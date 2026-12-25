const sequelize = require('../config/database');
const Customer = require('./Customer');
const Book = require('./Book');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Review = require('./Review');

// Q3: Relationships between Customer, Order, OrderItem and Book.
// One customer places many orders; one order has many items;
// each item belongs to one book.
Customer.hasMany(Order, { foreignKey: 'customerId', as: 'orders' });
Order.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

Book.hasMany(OrderItem, { foreignKey: 'bookId', as: 'orderItems' });
OrderItem.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

Customer.hasMany(Review, { foreignKey: 'customerId', as: 'reviews' });
Review.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });
Book.hasMany(Review, { foreignKey: 'bookId', as: 'reviews' });
Review.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

module.exports = { sequelize, Customer, Book, Order, OrderItem, Review };
