// Customer orders + tracking timeline.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TrackingTimeline from '../components/TrackingTimeline';
import { apiFetch } from '../api';

const badge = {
  Pending: 'bg-brass text-ink',
  Confirmed: 'bg-moss text-paper',
  Shipped: 'bg-pine text-paper',
  Delivered: 'bg-ink text-paper',
  Completed: 'bg-ink text-paper',
  Cancelled: 'bg-clay text-paper',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/orders')
      .then((d) => setOrders(d.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-5 pt-10">
      <p className="text-[11px] font-bold uppercase tracking-[.3em] text-brass">Order tracking</p>
      <h1 className="mt-1 text-4xl font-bold">My Orders</h1>
      <p className="mt-2 text-[#6b6252]">Newest first. The timeline moves as the shop packs and ships your books.</p>
      {loading && <p className="py-14 italic text-[#6b6252]">Loading your orders...</p>}
      {error && (
        <p className="py-8 font-semibold text-clay">
          {error} <Link to="/login" className="underline">Log in</Link> to see your orders.
        </p>
      )}
      {!loading && !error && orders.length === 0 && (
        <div className="py-16 text-center">
          <p className="serif text-2xl">No orders yet.</p>
          <Link to="/books" className="mt-5 inline-block bg-ink px-6 py-3 font-semibold text-paper hover:bg-pine">
            Browse books
          </Link>
        </div>
      )}
      {orders.map((order) => (
        <article key={order.id} className="border-b-2 border-[#ddd0b8] py-7">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold">Order #{order.id}</h2>
            <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${badge[order.status] || 'bg-parchment'}`}>
              {order.status}
            </span>
            <span className="ml-auto text-sm text-[#8a7f68]">{new Date(order.orderDate).toLocaleString()}</span>
          </div>
          <TrackingTimeline status={order.status} />
          <ul className="mt-4 space-y-1.5">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4 text-[15px]">
                <span>
                  {item.book ? (
                    <Link to={`/books/${item.book.id}`} className="font-semibold hover:text-pine">{item.book.title}</Link>
                  ) : `Book ${item.bookId}`}
                  <span className="text-[#8a7f68]"> × {item.quantity}</span>
                </span>
                <span>Rs. {(item.price * item.quantity).toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t border-[#ddd0b8] pt-3 font-bold">
            <span>Total</span><span>Rs. {Number(order.totalAmount).toLocaleString()}</span>
          </p>
        </article>
      ))}
    </main>
  );
}
