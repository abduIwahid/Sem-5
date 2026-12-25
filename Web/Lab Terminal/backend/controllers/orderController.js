// Orders: place order (save in DB), customer orders, admin view.
// Q3(5): orders of a customer are retrieved using associations
// (Customer -> orders -> items -> book).
const { sequelize, Customer, Book, Order, OrderItem } = require('../models');

const orderInclude = [{
  model: OrderItem,
  as: 'items',
  include: [{ model: Book, as: 'book' }],
}];

// Shared order creation used by POST /orders (Q1) and
// POST /api/orders (Q6). Input is validated before processing (Q7).
async function createOrder(customerId, bookId, quantity) {
  const qty = Number(quantity);
  if (!customerId || !bookId || !Number.isInteger(qty) || qty < 1) {
    const err = new Error('customerId, bookId and a valid quantity are required');
    err.status = 400;
    throw err;
  }
  return sequelize.transaction(async (t) => {
    const customer = await Customer.findByPk(customerId, { transaction: t });
    if (!customer) {
      const err = new Error('Customer not found');
      err.status = 404;
      throw err;
    }
    const book = await Book.findByPk(bookId, { transaction: t });
    if (!book) {
      const err = new Error('Book not found');
      err.status = 404;
      throw err;
    }
    if (book.stock < qty) {
      const err = new Error(`Only ${book.stock} copies available in stock`);
      err.status = 400;
      throw err;
    }
    const totalAmount = book.price * qty;
    const order = await Order.create(
      { customerId, orderDate: new Date(), totalAmount, status: 'Pending' },
      { transaction: t }
    );
    await OrderItem.create(
      { orderId: order.id, bookId, quantity: qty, price: book.price },
      { transaction: t }
    );
    await book.update({ stock: book.stock - qty }, { transaction: t });
    return Order.findByPk(order.id, { include: orderInclude, transaction: t });
  });
}

// POST /api/orders (logged in customer)
async function placeOrder(req, res) {
  try {
    const { bookId, quantity } = req.body;
    const order = await createOrder(req.session.user.id, bookId, quantity);
    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
}

// GET /api/orders (my orders, using associations)
async function myOrders(req, res) {
  try {
    const customer = await Customer.findByPk(req.session.user.id, {
      include: [{ model: Order, as: 'orders', include: orderInclude }],
      order: [[{ model: Order, as: 'orders' }, 'id', 'DESC']],
    });
    res.status(200).json({
      success: true,
      message: 'Orders retrieved successfully',
      data: customer ? customer.orders : [],
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET /api/orders/all (admin: view all customer orders)
async function allOrders(req, res) {
  try {
    const orders = await Order.findAll({
      include: [...orderInclude, { model: Customer, as: 'customer', attributes: ['id', 'name', 'email'] }],
      order: [['id', 'DESC']],
    });
    res.status(200).json({ success: true, message: 'All orders retrieved successfully', data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET /api/customers/:id/orders (Q3 association demo)
async function ordersByCustomer(req, res) {
  try {
    const customer = await Customer.findByPk(req.params.id, {
      attributes: ['id', 'name', 'email', 'role'],
      include: [{ model: Order, as: 'orders', include: orderInclude }],
    });
    if (!customer) return res.status(404).json({ success: false, message: 'Customer not found' });
    res.status(200).json({ success: true, message: 'Customer orders retrieved', data: customer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// POST /api/orders/checkout — cart checkout with multiple items.
// Body: { items: [{ bookId, quantity }, ...] }
async function checkout(req, res) {
  try {
    const items = Array.isArray(req.body.items) ? req.body.items : [];
    if (items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }
    const order = await sequelize.transaction(async (t) => {
      let totalAmount = 0;
      const lines = [];
      for (const item of items) {
        const qty = Number(item.quantity);
        if (!item.bookId || !Number.isInteger(qty) || qty < 1) {
          const err = new Error('Each cart item needs a bookId and a valid quantity');
          err.status = 400; throw err;
        }
        const book = await Book.findByPk(item.bookId, { transaction: t });
        if (!book) { const err = new Error('Book not found'); err.status = 404; throw err; }
        if (book.stock < qty) {
          const err = new Error(`Only ${book.stock} copies of "${book.title}" available`);
          err.status = 400; throw err;
        }
        totalAmount += book.price * qty;
        lines.push({ book, qty });
      }
      const created = await Order.create(
        { customerId: req.session.user.id, orderDate: new Date(), totalAmount, status: 'Pending' },
        { transaction: t }
      );
      for (const { book, qty } of lines) {
        await OrderItem.create(
          { orderId: created.id, bookId: book.id, quantity: qty, price: book.price },
          { transaction: t }
        );
        await book.update({ stock: book.stock - qty }, { transaction: t });
      }
      return Order.findByPk(created.id, { include: orderInclude, transaction: t });
    });
    res.status(201).json({ success: true, message: 'Checkout successful. Order placed!', data: order });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
}

// GET /api/orders/:id — track one order (owner or admin)
async function trackOrder(req, res) {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [...orderInclude, { model: Customer, as: 'customer', attributes: ['id', 'name', 'email'] }],
    });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (req.session.user.role !== 'admin' && order.customerId !== req.session.user.id) {
      return res.status(403).json({ success: false, message: 'This order belongs to another customer' });
    }
    res.status(200).json({ success: true, message: 'Order retrieved successfully', data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Completed', 'Cancelled'];

// PUT /api/orders/:id/status — admin moves tracking status
async function updateOrderStatus(req, res) {
  try {
    const { status } = req.body;
    if (!ORDER_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: `Status must be one of: ${ORDER_STATUSES.join(', ')}` });
    }
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    await order.update({ status });
    const saved = await Order.findByPk(order.id, {
      include: [...orderInclude, { model: Customer, as: 'customer', attributes: ['id', 'name', 'email'] }],
    });
    res.status(200).json({ success: true, message: `Order status updated to ${status}`, data: saved });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = { createOrder, placeOrder, checkout, myOrders, allOrders, ordersByCustomer, trackOrder, updateOrderStatus };
