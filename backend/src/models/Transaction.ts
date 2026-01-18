import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../database/connection';
import User from './User';
import Order from './Order';

interface TransactionAttributes {
  id: number;
  type: 'receita' | 'despesa';
  category: string;
  subcategory?: string;
  description: string;
  amount: number;
  date: Date;
  paymentMethod?: string;
  status: 'pendente' | 'confirmado' | 'cancelado';
  orderId?: number;
  userId?: number;
  recurring: boolean;
  recurringFrequency?: 'diario' | 'semanal' | 'quinzenal' | 'mensal' | 'anual';
  recurrenceEndDate?: Date;
  tags?: string;
  attachment?: string;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface TransactionCreationAttributes extends Optional<TransactionAttributes, 'id' | 'subcategory' | 'paymentMethod' | 'orderId' | 'userId' | 'recurring' | 'recurringFrequency' | 'recurrenceEndDate' | 'tags' | 'attachment' | 'notes'> {}

class Transaction extends Model<TransactionAttributes, TransactionCreationAttributes> implements TransactionAttributes {
  public id!: number;
  public type!: 'receita' | 'despesa';
  public category!: string;
  public subcategory?: string;
  public description!: string;
  public amount!: number;
  public date!: Date;
  public paymentMethod?: string;
  public status!: 'pendente' | 'confirmado' | 'cancelado';
  public orderId?: number;
  public userId?: number;
  public recurring!: boolean;
  public recurringFrequency?: 'diario' | 'semanal' | 'quinzenal' | 'mensal' | 'anual';
  public recurrenceEndDate?: Date;
  public tags?: string;
  public attachment?: string;
  public notes?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Transaction.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    type: {
      type: DataTypes.ENUM('receita', 'despesa'),
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    subcategory: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    paymentMethod: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pendente', 'confirmado', 'cancelado'),
      allowNull: false,
      defaultValue: 'confirmado',
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'orders',
        key: 'id',
      },
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    recurring: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    recurringFrequency: {
      type: DataTypes.ENUM('diario', 'semanal', 'quinzenal', 'mensal', 'anual'),
      allowNull: true,
    },
    recurrenceEndDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    tags: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    attachment: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'transactions',
  }
);

// Relationships
Transaction.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
Transaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export default Transaction;
