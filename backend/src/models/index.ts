import User from './User';
import Customer from './Customer';
import Product from './Product';
import Service from './Service';
import Order from './Order';
import OrderItem from './OrderItem';
import Transaction from './Transaction';
import Goal from './Goal';
import Campaign from './Campaign';

// Definir relacionamentos
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
Customer.hasMany(Order, { foreignKey: 'customerId', as: 'orders' });
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
Service.hasMany(OrderItem, { foreignKey: 'serviceId', as: 'orderItems' });
Order.hasMany(Transaction, { foreignKey: 'orderId', as: 'transactions' });

export {
  User,
  Customer,
  Product,
  Service,
  Order,
  OrderItem,
  Transaction,
  Goal,
  Campaign,
};
