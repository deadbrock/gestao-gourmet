import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../database/connection';

interface CustomerAttributes {
  id: number;
  name: string;
  email?: string;
  phone: string;
  cpf?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  notes?: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate?: Date;
  source: 'chatbot' | 'manual' | 'website';
  active: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CustomerCreationAttributes extends Optional<CustomerAttributes, 'id' | 'email' | 'cpf' | 'address' | 'city' | 'state' | 'zipCode' | 'notes' | 'totalOrders' | 'totalSpent' | 'lastOrderDate' | 'source' | 'active'> {}

class Customer extends Model<CustomerAttributes, CustomerCreationAttributes> implements CustomerAttributes {
  public id!: number;
  public name!: string;
  public email?: string;
  public phone!: string;
  public cpf?: string;
  public address?: string;
  public city?: string;
  public state?: string;
  public zipCode?: string;
  public notes?: string;
  public totalOrders!: number;
  public totalSpent!: number;
  public lastOrderDate?: Date;
  public source!: 'chatbot' | 'manual' | 'website';
  public active!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Customer.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cpf: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    state: {
      type: DataTypes.STRING(2),
      allowNull: true,
    },
    zipCode: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    totalOrders: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    totalSpent: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    lastOrderDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    source: {
      type: DataTypes.ENUM('chatbot', 'manual', 'website'),
      defaultValue: 'manual',
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: 'customers',
  }
);

export default Customer;
