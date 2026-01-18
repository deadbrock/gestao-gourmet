import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../database/connection';
import Order from './Order';
import Product from './Product';
import Service from './Service';

interface OrderItemAttributes {
  id: number;
  orderId: number;
  productId?: number;
  serviceId?: number;
  itemType: 'produto' | 'servico';
  name: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface OrderItemCreationAttributes extends Optional<OrderItemAttributes, 'id' | 'productId' | 'serviceId' | 'notes'> {}

class OrderItem extends Model<OrderItemAttributes, OrderItemCreationAttributes> implements OrderItemAttributes {
  public id!: number;
  public orderId!: number;
  public productId?: number;
  public serviceId?: number;
  public itemType!: 'produto' | 'servico';
  public name!: string;
  public quantity!: number;
  public unitPrice!: number;
  public subtotal!: number;
  public notes?: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

OrderItem.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'orders',
        key: 'id',
      },
    },
    productId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'products',
        key: 'id',
      },
    },
    serviceId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'services',
        key: 'id',
      },
    },
    itemType: {
      type: DataTypes.ENUM('produto', 'servico'),
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    unitPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'order_items',
  }
);

// Relationships
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
OrderItem.belongsTo(Service, { foreignKey: 'serviceId', as: 'service' });

export default OrderItem;
