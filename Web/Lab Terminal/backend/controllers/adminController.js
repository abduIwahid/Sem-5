// Admin dashboard statistics: aggregates real rows from PostgreSQL
// through Sequelize associations for the Ledger dashboard graphs.
const { Customer, Book, Order, OrderItem, Review } = require('../models');

const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Completed', 'Cancelled'];
const dayKey = (d) => {
  const date = new Date(d);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

// GET /api/admin/stats (admin only)
async function dashboardStats(req, res) {
  try {
    const [customers, books, orders, reviews] = await Promise.all([
      Customer.findAll({ attributes: ['id', 'name', 'email', 'role'] }),
      Book.findAll({ order: [['stock', 'ASC']] }),
      Order.findAll({
        include: [
          { model: Customer, as: 'customer', attributes: ['id', 'name', 'email'] },
          { model: OrderItem, as: 'items', include: [{ model: Book, as: 'book', attributes: ['id', 'title', 'category'] }] },
        ],
        order: [['orderDate', 'DESC'], ['id', 'DESC']],
      }),
      Review.findAll({
        include: [
          { model: Customer, as: 'customer', attributes: ['id', 'name'] },
          { model: Book, as: 'book', attributes: ['id', 'title'] },
        ],
        order: [['id', 'DESC']],
        limit: 5,
      }),
    ]);

    const liveOrders = orders.filter((o) => o.status !== 'Cancelled');
    const revenue = liveOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
    const totalStock = books.reduce((sum, b) => sum + Number(b.stock || 0), 0);
    const lowStock = books.filter((b) => Number(b.stock) <= 8);

    // Revenue for each of the last 12 days (zero-filled for the bar chart).
    const revenueByDay = [];
    for (let i = 11; i >= 0; i -= 1) {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - i);
      const key = dayKey(date);
      const dayRevenue = liveOrders
        .filter((o) => dayKey(o.orderDate) === key)
        .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
      revenueByDay.push({
        date: key,
        label: date.toLocaleDateString('en-GB', { weekday: 'short' }),
        day: date.getDate(),
        revenue: dayRevenue,
      });
    }

    const statusCounts = STATUSES.map((status) => ({
      status,
      count: orders.filter((o) => o.status === status).length,
    })).filter((row) => row.count > 0);

    // Category sales + top books from order_items (copies and rupees).
    const categoryMap = new Map();
    const bookMap = new Map();
    for (const order of liveOrders) {
      for (const item of order.items || []) {
        const qty = Number(item.quantity || 0);
        const amount = qty * Number(item.price || 0);
        const category = item.book ? item.book.category : 'Other';
        const title = item.book ? item.book.title : `Book ${item.bookId}`;
        const cat = categoryMap.get(category) || { category, copies: 0, revenue: 0 };
        cat.copies += qty; cat.revenue += amount;
        categoryMap.set(category, cat);
        const top = bookMap.get(title) || { title, copies: 0, revenue: 0 };
        top.copies += qty; top.revenue += amount;
        bookMap.set(title, top);
      }
    }

    res.status(200).json({
      success: true,
      message: 'Dashboard statistics retrieved successfully',
      data: {
        kpis: {
          revenue,
          orders: orders.length,
          customers: customers.filter((c) => c.role !== 'admin').length,
          books: books.length,
          totalStock,
          avgOrder: liveOrders.length ? Math.round(revenue / liveOrders.length) : 0,
          lowStock: lowStock.length,
          reviews: await Review.count(),
          avgRating: reviews.length
            ? Number((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1))
            : 0,
        },
        revenueByDay,
        statusCounts,
        categorySales: [...categoryMap.values()].sort((a, b) => b.copies - a.copies),
        topBooks: [...bookMap.values()].sort((a, b) => b.copies - a.copies).slice(0, 5),
        recentOrders: orders.slice(0, 8),
        lowStockBooks: lowStock.slice(0, 6),
        recentReviews: reviews,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = { dashboardStats };
