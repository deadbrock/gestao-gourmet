import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../database/connection';

interface ServiceAttributes {
  id: number;
  name: string;
  description?: string;
  type: 'aluguel_carrinho' | 'aluguel_estande' | 'evento' | 'personalizado';
  pricePerHour?: number;
  pricePerDay?: number;
  pricePerEvent?: number;
  deposit?: number;
  maxDistance?: number;
  transportFee?: number;
  image?: string;
  active: boolean;
  featured: boolean;
  includes?: string;
  requirements?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ServiceCreationAttributes extends Optional<ServiceAttributes, 'id' | 'description' | 'pricePerHour' | 'pricePerDay' | 'pricePerEvent' | 'deposit' | 'maxDistance' | 'transportFee' | 'image' | 'active' | 'featured' | 'includes' | 'requirements'> {}

class Service extends Model<ServiceAttributes, ServiceCreationAttributes> implements ServiceAttributes {
  public id!: number;
  public name!: string;
  public description?: string;
  public type!: 'aluguel_carrinho' | 'aluguel_estande' | 'evento' | 'personalizado';
  public pricePerHour?: number;
  public pricePerDay?: number;
  public pricePerEvent?: number;
  public deposit?: number;
  public maxDistance?: number;
  public transportFee?: number;
  public image?: string;
  public active!: boolean;
  public featured!: boolean;
  public includes?: string;
  public requirements?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Service.init(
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
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM('aluguel_carrinho', 'aluguel_estande', 'evento', 'personalizado'),
      allowNull: false,
    },
    pricePerHour: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    pricePerDay: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    pricePerEvent: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    deposit: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0,
    },
    maxDistance: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Distância máxima em km',
    },
    transportFee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Taxa de transporte por km',
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    featured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    includes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'O que está incluído no serviço',
    },
    requirements: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Requisitos para contratar o serviço',
    },
  },
  {
    sequelize,
    tableName: 'services',
  }
);

export default Service;
