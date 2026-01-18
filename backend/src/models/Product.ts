import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../database/connection';

interface ProductAttributes {
  id: number;
  name: string;
  description?: string;
  category: 'pipoca' | 'bebida' | 'combo' | 'adicional';
  type: 'produto' | 'servico';
  price: number;
  cost?: number;
  stock?: number;
  minStock?: number;
  image?: string;
  active: boolean;
  featured: boolean;
  sabor?: string;
  tamanho?: string;
  ingredients?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ProductCreationAttributes extends Optional<ProductAttributes, 'id' | 'description' | 'cost' | 'stock' | 'minStock' | 'image' | 'active' | 'featured' | 'sabor' | 'tamanho' | 'ingredients'> {}

class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
  public id!: number;
  public name!: string;
  public description?: string;
  public category!: 'pipoca' | 'bebida' | 'combo' | 'adicional';
  public type!: 'produto' | 'servico';
  public price!: number;
  public cost?: number;
  public stock?: number;
  public minStock?: number;
  public image?: string;
  public active!: boolean;
  public featured!: boolean;
  public sabor?: string;
  public tamanho?: string;
  public ingredients?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Product.init(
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
    category: {
      type: DataTypes.ENUM('pipoca', 'bebida', 'combo', 'adicional'),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('produto', 'servico'),
      allowNull: false,
      defaultValue: 'produto',
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    cost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
    },
    minStock: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 5,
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
    sabor: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    tamanho: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ingredients: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'products',
  }
);

export default Product;
