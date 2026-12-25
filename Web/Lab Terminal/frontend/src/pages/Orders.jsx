// Customer orders page: orders saved in PostgreSQL are
// fetched from the backend and shown here.
import { useEffect, useState } from 'react';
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
      {loading && <p>Loading orders...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((order) => (
        <article key={order.id} className="order-card">
          <h3>Order #{order.id} — {order.status}</h3>
          <p>Date: {new Date(order.orderDate).toLocaleString()}</p>
          {order.items.map((item) => (
            <p key={item.id}>
              {item.book ? item.book.title : `Book ${item.bookId}`} x {item.quantity} — Rs. {item.price}
            </p>
          ))}
          <p className="book-price">Total: Rs. {order.totalAmount}</p>
        </article>
      ))}
    </main>
  );
}
