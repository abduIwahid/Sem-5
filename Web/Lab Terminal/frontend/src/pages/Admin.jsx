// Admin Ledger dashboard (Preview 1 design): newspaper masthead,
// animated KPI counters, revenue bars, status donut, category and
// top-book bars — all from GET /api/admin/stats (real DB data).
// Below the ledger: add/update/delete books + order status control.
import { useEffect, useRef, useState } from 'react';
import { BookCover } from '../components/BookCard';
import { apiFetch } from '../api';

const emptyForm = { title: '', author: '', category: 'Fantasy', price: '', stock: '', coverImage: '', description: '', featured: false };
const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
const field = 'mt-1.5 w-full border border-[#cbb99f] bg-[#fffdf6] px-3 py-2.5 text-sm';
const STATUS_COLORS = { Delivered: '#1e4634', Completed: '#1e4634', Shipped: '#b07d2b', Pending: '#a44a2a', Confirmed: '#cbbfa5', Cancelled: '#8a7f68' };
const BAR_COLORS = ['#1e4634', '#b07d2b', '#a44a2a', '#5b7553', '#7a6a53'];
const rs = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

// Animated counter: counts up when the value arrives.
function Counter({ value, prefix = '', suffix = '' }) {
  const [shown, setShown] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    const target = Number(value || 0);
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1100);
      setShown(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value]);
  return <>{prefix}{shown.toLocaleString()}{suffix}</>;
}

function HBar({ label, value, max, color, delay }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setWidth(max ? (value / max) * 100 : 0), 60 + delay);
    return () => clearTimeout(id);
  }, [value, max, delay]);
  return (
    <div className="my-3">
      <div className="mb-1.5 flex justify-between gap-3 text-[13px]">
        <span className="truncate">{label}</span><b className="shrink-0">{value} sold</b>
      </div>
      <div className="h-2.5 bg-[#e4dac4]">
        <div className="ledger-fill h-full" style={{ width: `${width}%`, background: color }} />
      </div>
    </div>
  );
}

function StatusDonut({ rows, total }) {
  const C = 2 * Math.PI * 70;
  let offset = 0;
  return (
    <div className="flex flex-wrap items-center gap-7">
      <svg className="ledger-donut" width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Orders by status">
        {rows.map((row) => {
          const frac = total ? row.count / total : 0;
          const dash = Math.max(0, frac * C - 4);
          const el = (
            <circle key={row.status} cx="90" cy="90" r="70" fill="none" strokeWidth="26"
              stroke={STATUS_COLORS[row.status] || '#7a6a53'}
              strokeDasharray={`${dash} ${C}`} strokeDashoffset={-offset * C} />
          );
          offset += frac;
          return el;
        })}
      </svg>
      <div className="text-sm leading-8">
        {rows.map((row) => (
          <p key={row.status}>
            <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle"
              style={{ background: STATUS_COLORS[row.status] || '#7a6a53' }} />
            {row.status} <b>{total ? Math.round((row.count / total) * 100) : 0}%</b>
            <span className="text-[#8a7f68]"> ({row.count})</span>
          </p>
        ))}
        {rows.length === 0 && <p className="italic text-[#8a7f68]">No orders yet.</p>}
      </div>
    </div>
  );
}

function RevenueBars({ rows }) {
  const [grown, setGrown] = useState(false);
  useEffect(() => { const id = setTimeout(() => setGrown(true), 80); return () => clearTimeout(id); }, []);
  const max = Math.max(1, ...rows.map((r) => r.revenue));
  return (
    <div className="flex h-56 items-end gap-2 border-b-2 border-[#21312a] pt-3 sm:gap-2.5">
      {rows.map((row, i) => (
        <div key={row.date} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <div title={`${row.date}: ${rs(row.revenue)}`} className="ledger-bar w-full max-w-11 cursor-pointer"
            style={{
              height: grown ? `${Math.max(2, (row.revenue / max) * 100)}%` : 0,
              background: i % 2 ? '#b07d2b' : '#1e4634',
              transitionDelay: `${i * 70}ms`,
            }} />
          <span className="text-[10px] text-[#8a7f68]">{row.label} {row.day}</span>
        </div>
      ))}
    </div>
  );
}

export default function Admin() {
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  async function load() {
    const [booksData, ordersData, statsData] = await Promise.all([
      apiFetch('/api/books?page=1&limit=50'),
      apiFetch('/api/orders/all').catch(() => ({ data: [] })),
      apiFetch('/api/admin/stats').catch(() => ({ data: null })),
    ]);
    setBooks(booksData.data);
    setOrders(ordersData.data);
    setStats(statsData.data);
  }
  useEffect(() => { load().catch((e) => { setIsError(true); setMessage(e.message); }); }, []);

  function say(text, error = false) { setMessage(text); setIsError(error); }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const body = JSON.stringify({ ...form, price: Number(form.price), stock: Number(form.stock) });
      if (editingId) {
        await apiFetch(`/api/books/${editingId}`, { method: 'PUT', body });
        say('Book updated successfully');
      } else {
        await apiFetch('/api/books', { method: 'POST', body });
        say('Book added successfully');
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) { say(err.message, true); }
  }

  async function handleDelete(id) {
    try {
      await apiFetch(`/api/books/${id}`, { method: 'DELETE' });
      say('Book deleted successfully');
      load();
    } catch (err) { say(err.message, true); }
  }

  async function changeStatus(orderId, status) {
    try {
      const data = await apiFetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      });
      say(data.message);
      load();
    } catch (err) { say(err.message, true); }
  }

  const k = stats?.kpis || {};
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
  const kpis = [
    ['Revenue', k.revenue, 'Rs. ', '', 'all live orders'],
    ['Orders', k.orders, '', '', 'in the ledger'],
    ['Customers', k.customers, '', '', 'registered readers'],
    ['Books in stock', k.books, '', ' titles', `${k.totalStock ?? 0} copies`],
    ['Avg order', k.avgOrder, 'Rs. ', '', 'per order'],
    ['Low stock', k.lowStock, '', ' alerts', 'needs reorder'],
  ];
  const maxCategory = Math.max(1, ...(stats?.categorySales || []).map((r) => r.copies));
  const maxTop = Math.max(1, ...(stats?.topBooks || []).map((r) => r.copies));

  return (
    <main className="mx-auto max-w-6xl px-5 pt-10 text-[#21312a]">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b-4 border-double border-[#21312a] pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-clay">The Corner Bookshop · Admin Ledger</p>
          <h1 className="mt-1 text-4xl font-bold sm:text-[42px]">Shop Dashboard</h1>
        </div>
        <p className="text-right text-[13px]">{today}<br /><b>Admin Desk</b></p>
      </header>

      {message && <p className={`mt-4 font-semibold ${isError ? 'text-clay' : 'text-pine'}`}>{message}</p>}
      {!stats && <p className="py-10 italic text-[#8a7f68]">Opening the ledger…</p>}

      {stats && (
        <>
          <div className="grid grid-cols-2 border-b border-[#cbbfa5] sm:grid-cols-3 lg:grid-cols-6">
            {kpis.map(([label, value, prefix, suffix, note]) => (
              <div key={label} className="border-r border-[#ddd2ba] px-4 py-4 last:border-r-0 sm:px-5">
                <small className="text-[11px] uppercase tracking-[.14em] text-[#8a7f68]">{label}</small>
                <b className="serif my-1 block text-[28px] leading-none sm:text-[32px]">
                  <Counter value={value} prefix={prefix} suffix={suffix} />
                </b>
                <em className="text-xs not-italic text-[#1e7a4a]">{note}</em>
              </div>
            ))}
          </div>

          <div className="mt-9 grid gap-11 lg:grid-cols-[2fr_1fr]">
            <section className="border-t-2 border-[#21312a] pt-4">
              <h2 className="text-[22px] font-bold">Revenue — last 12 days</h2>
              <p className="mb-4 text-xs text-[#8a7f68]">Daily sales in rupees · hover a bar</p>
              <RevenueBars rows={stats.revenueByDay} />
            </section>
            <section className="border-t-2 border-[#21312a] pt-4">
              <h2 className="text-[22px] font-bold">Orders by status</h2>
              <p className="mb-4 text-xs text-[#8a7f68]">{k.orders} orders in the ledger</p>
              <StatusDonut rows={stats.statusCounts} total={k.orders} />
            </section>
          </div>

          <div className="mt-9 grid gap-11 lg:grid-cols-[2fr_1fr]">
            <section className="border-t-2 border-[#21312a] pt-4">
              <h2 className="text-[22px] font-bold">Recent orders</h2>
              <p className="mb-3 text-xs text-[#8a7f68]">Latest first · status neeche Admin Desk se badlo</p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead><tr className="text-left text-[11px] uppercase tracking-widest text-[#8a7f68]">
                    <th className="px-2 py-2.5">Order</th><th className="px-2 py-2.5">Customer</th>
                    <th className="px-2 py-2.5">Books</th><th className="px-2 py-2.5">Total</th><th className="px-2 py-2.5">Status</th>
                  </tr></thead>
                  <tbody>
                    {stats.recentOrders.map((order) => (
                      <tr key={order.id} className="border-t border-[#ddd2ba] transition-colors hover:bg-[#efe7d3]">
                        <td className="px-2 py-2.5">#{order.id}</td>
                        <td className="px-2 py-2.5">{order.customer ? order.customer.name : `Customer ${order.customerId}`}</td>
                        <td className="px-2 py-2.5">{(order.items || []).map((i) => `${i.book ? i.book.title : i.bookId} ×${i.quantity}`).join(', ')}</td>
                        <td className="px-2 py-2.5">{rs(order.totalAmount)}</td>
                        <td className="px-2 py-2.5">
                          <span className="rounded-full px-2.5 py-0.5 text-[11px]"
                            style={{ background: order.status === 'Delivered' || order.status === 'Completed' ? '#1e4634' : order.status === 'Pending' ? '#f3d9a4' : '#cfe0d2', color: order.status === 'Delivered' || order.status === 'Completed' ? '#fff' : '#21312a' }}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="border-t-2 border-[#21312a] pt-4">
              <h2 className="text-[22px] font-bold">Sales by category</h2>
              <p className="mb-3 text-xs text-[#8a7f68]">Copies sold</p>
              {stats.categorySales.map((row, i) => (
                <HBar key={row.category} label={row.category} value={row.copies} max={maxCategory}
                  color={BAR_COLORS[i % BAR_COLORS.length]} delay={i * 90} />
              ))}
              {stats.categorySales.length === 0 && <p className="italic text-[#8a7f68]">No sales yet.</p>}
            </section>
          </div>

          <div className="mt-9 grid gap-11 lg:grid-cols-[2fr_1fr]">
            <section className="border-t-2 border-[#21312a] pt-4">
              <h2 className="text-[22px] font-bold">Top selling books</h2>
              <p className="mb-3 text-xs text-[#8a7f68]">From order items in the database</p>
              {stats.topBooks.map((row, i) => (
                <HBar key={row.title} label={row.title} value={row.copies} max={maxTop}
                  color={BAR_COLORS[(i + 2) % BAR_COLORS.length]} delay={i * 90} />
              ))}
              {stats.topBooks.length === 0 && <p className="italic text-[#8a7f68]">No sales yet.</p>}
            </section>
            <section className="border-t-2 border-[#21312a] pt-4">
              <h2 className="text-[22px] font-bold">Low stock &amp; reviews</h2>
              <p className="mb-3 text-xs text-[#8a7f68]">Reorder soon · {k.reviews} reviews, avg {k.avgRating}★</p>
              <div className="text-sm leading-8">
                {stats.lowStockBooks.map((book) => (
                  <p key={book.id}>⚠ <b>{book.title}</b> — only {book.stock} left</p>
                ))}
                {stats.lowStockBooks.length === 0 && <p>Every shelf is well stocked.</p>}
              </div>
              <hr className="my-4 border-[#ddd2ba]" />
              <div className="space-y-2 text-sm leading-6">
                {stats.recentReviews.map((review) => (
                  <p key={review.id}>
                    <span className="text-brass">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>{' '}
                    “{review.comment}” — {review.customer ? review.customer.name : 'Reader'}
                    {review.book ? <span className="text-[#8a7f68]"> on {review.book.title}</span> : null}
                  </p>
                ))}
                {stats.recentReviews.length === 0 && <p className="italic text-[#8a7f68]">No reviews yet.</p>}
              </div>
            </section>
          </div>
        </>
      )}

      <h2 className="serif mt-14 border-b-4 border-double border-[#21312a] pb-3 text-3xl font-bold">Admin Desk</h2>
      <div className="mt-10 grid gap-12 lg:grid-cols-[340px_1fr]">
        <section>
          <h2 className="border-b-2 border-ink pb-2 text-2xl font-bold">
            {editingId ? 'Update book' : 'Add a new book'}
          </h2>
          <form onSubmit={handleSubmit} className="mt-5">
            <label className="text-sm font-semibold">Title
              <input placeholder="Book title" value={form.title} required className={field}
                onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
            <label className="mt-3 block text-sm font-semibold">Author
              <input placeholder="Author name" value={form.author} required className={field}
                onChange={(e) => setForm({ ...form, author: e.target.value })} /></label>
            <label className="mt-3 block text-sm font-semibold">Category
              <select value={form.category} required className={field}
                onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {['Fantasy', 'Programming', 'Database', 'Computer Science', 'Self Help'].map((c) =>
                  <option key={c} value={c}>{c}</option>)}
              </select></label>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <label className="text-sm font-semibold">Price (Rs.)
                <input type="number" min="0" placeholder="1500" value={form.price} required className={field}
                  onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
              <label className="text-sm font-semibold">Stock
                <input type="number" min="0" placeholder="10" value={form.stock} required className={field}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
            </div>
            <label className="mt-3 block text-sm font-semibold">Cover image URL
              <input placeholder="https://covers.openlibrary.org/b/isbn/...-L.jpg"
                value={form.coverImage || ''} className={field}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })} /></label>
            <label className="mt-3 block text-sm font-semibold">Description
              <textarea rows={3} placeholder="One or two lines about the book"
                value={form.description || ''} className={field}
                onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
            <label className="mt-3 flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={Boolean(form.featured)}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
              Featured on the front table
            </label>
            <button type="submit" className="mt-5 w-full bg-ink py-3 font-bold text-paper hover:bg-pine">
              {editingId ? 'Update book' : 'Add book'}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}
                className="mt-2 w-full border border-ink/40 py-2.5 font-semibold hover:bg-parchment">
                Cancel editing
              </button>
            )}
          </form>
        </section>

        <section>
          <h2 className="border-b-2 border-ink pb-2 text-2xl font-bold">Customer orders &amp; tracking</h2>
          {orders.length === 0 && <p className="py-6 italic text-[#6b6252]">No orders yet.</p>}
          {orders.map((order) => (
            <div key={order.id} className="flex flex-wrap items-center gap-3 border-b border-[#ddd0b8] py-4">
              <div className="min-w-44">
                <p className="font-bold">Order #{order.id}</p>
                <p className="text-sm text-[#8a7f68]">
                  {order.customer ? order.customer.name : `Customer ${order.customerId}`} &middot;
                  Rs. {Number(order.totalAmount).toLocaleString()}
                </p>
                <p className="text-xs text-[#8a7f68]">
                  {order.items.map((i) => `${i.book ? i.book.title : i.bookId} ×${i.quantity}`).join(', ')}
                </p>
              </div>
              <label className="ml-auto text-sm font-semibold">
                Status{' '}
                <select value={order.status} onChange={(e) => changeStatus(order.id, e.target.value)}
                  className="border border-[#cbb99f] bg-[#fffdf6] px-2 py-2">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  {order.status === 'Completed' && <option value="Completed">Completed</option>}
                </select>
              </label>
            </div>
          ))}

          <h2 className="mt-12 border-b-2 border-ink pb-2 text-2xl font-bold">Books on the shelves</h2>
          {books.map((book) => (
            <div key={book.id} className="flex items-center gap-4 border-b border-[#ddd0b8] py-3">
              <BookCover book={book} className="h-16 w-12 shrink-0" />
              <div className="min-w-0">
                <p className="serif truncate font-bold">{book.title}</p>
                <p className="text-sm text-[#8a7f68]">
                  {book.author} &middot; {book.category} &middot; Rs. {Number(book.price).toLocaleString()} &middot; Stock {book.stock}
                  {book.featured ? ' · Featured' : ''}
                </p>
              </div>
              <span className="ml-auto flex shrink-0 gap-2">
                <button onClick={() => { setEditingId(book.id); setForm(book); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="border border-ink/40 px-3 py-1.5 text-sm font-semibold hover:bg-parchment">Edit</button>
                <button onClick={() => handleDelete(book.id)}
                  className="bg-clay px-3 py-1.5 text-sm font-semibold text-paper hover:bg-ink">Delete</button>
              </span>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
