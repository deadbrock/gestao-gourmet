import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../database/connection';
import Customer from './Customer';
import User from './User';

interface OrderAttributes {
  id: number;
  customerId: number;
  userId?: number;
  orderNumber: string;
  type: 'venda' | 'aluguel' | 'evento';
  status: 'pendente' | 'confirmado' | 'preparando' | 'pronto' | 'entregue' | 'cancelado';
  paymentStatus: 'pendente' | 'pago' | 'parcial' | 'reembolsado';
  paymentMethod?: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  notes?: string;
  chatbotSource: boolean;
  chatbotId?: string;
  deliveryAddress?: string;
  deliveryDate?: Date;
  returnDate?: Date;
  eventDate?: Date;
  eventLocation?: string;
  cancelReason?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface OrderCreationAttributes extends Optional<OrderAttributes, 'id' | 'userId' | 'discount' | 'deliveryFee' | 'notes' | 'chatbotSource' | 'chatbotId' | 'deliveryAddress' | 'deliveryDate' | 'returnDate' | 'eventDate' | 'eventLocation' | 'cancelReason' | 'paymentMethod'> {}

class Order extends Model<OrderAttributes, OrderCreationAttributes> implements OrderAttributes {
  public id!: number;
  public customerId!: number;
  public userId?: number;
  public orderNumber!: string;
  public type!: 'venda' | 'aluguel' | 'evento';
  public status!: 'pendente' | 'confirmado' | 'preparando' | 'pronto' | 'entregue' | 'cancelado';
  public paymentStatus!: 'pendente' | 'pago' | 'parcial' | 'reembolsado';
  public paymentMethod?: string;
  public subtotal!: number;
  public discount!: number;
  public deliveryFee!: number;
  public total!: number;
  public notes?: string;
  public chatbotSource!: boolean;
  public chatbotId?: string;
  public deliveryAddress?: string;
  public deliveryDate?: Date;
  public returnDate?: Date;
  public eventDate?: Date;
  public eventLocation?: string;
  public cancelReason?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    customerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'customers',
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
    orderNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    type: {
      type: DataTypes.ENUM('venda', 'aluguel', 'evento'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pendente', 'confirmado', 'preparando', 'pronto', 'entregue', 'cancelado'),
      allowNull: false,
      defaultValue: 'pendente',
    },
    paymentStatus: {
      type: DataTypes.ENUM('pendente', 'pago', 'parcial', 'reembolsado'),
      allowNull: false,
      defaultValue: 'pendente',
    },
    paymentMethod: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    discount: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    deliveryFee: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    chatbotSource: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    chatbotId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    deliveryAddress: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    deliveryDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    returnDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    eventDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    eventLocation: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    cancelReason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'orders',
  }
);

// Relationships
Order.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export default Order;
