// Customer orders page: orders saved in PostgreSQL are
// fetched from the backend and shown here.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/orders')
      .then((data) => setOrders(data.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page">
      <h1>My Orders</h1>
      <p className="page-sub">Every order you place is saved in the database and listed here, newest first.</p>
      {loading && (
        <div className="state-box"><div className="spinner" /><strong>Loading orders...</strong></div>
      )}
      {error && <p className="error">{error}</p>}
      {!loading && !error && orders.length === 0 && (
        <div className="state-box">
          <strong>No orders yet</strong>
          Browse the catalogue and place your first order.
          <p style={{ marginTop: 16 }}><Link className="button-link" to="/books">Browse Books</Link></p>
        </div>
      )}
      <div className="order-list">
        {orders.map((order) => (
          <article key={order.id} className="order-card">
            <div className="order-head">
              <h3>Order #{order.id}</h3>
              <span className={`status-badge status-${String(order.status).toLowerCase()}`}>{order.status}</span>
            </div>
            <p className="order-date">{new Date(order.orderDate).toLocaleString()}</p>
            {order.items.map((item) => (
              <div key={item.id} className="order-item">
                <span>{item.book ? item.book.title : `Book ${item.bookId}`} &times; {item.quantity}</span>
                <span>Rs. {Number(item.price).toLocaleString()}</span>
              </div>
            ))}
            <div className="order-total-row">
              <span>Total</span>
              <span>Rs. {Number(order.totalAmount).toLocaleString()}</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
