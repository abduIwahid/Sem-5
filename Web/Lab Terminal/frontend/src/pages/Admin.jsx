// Admin desk: add/update/delete books, view customer orders and
// move order tracking status. Backend restricts with isAdmin (Q2).
import { useEffect, useState } from 'react';
import { BookCover } from '../components/BookCard';
import { apiFetch } from '../api';

const emptyForm = { title: '', author: '', category: 'Fantasy', price: '', stock: '', coverImage: '', description: '', featured: false };
const STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
const field = 'mt-1.5 w-full border border-[#cbb99f] bg-[#fffdf6] px-3 py-2.5 text-sm';

export default function Admin() {
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  async function load() {
    const booksData = await apiFetch('/api/books?page=1&limit=50');
    setBooks(booksData.data);
    const ordersData = await apiFetch('/api/orders/all').catch(() => ({ data: [] }));
    setOrders(ordersData.data);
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

  const totalStock = books.reduce((s, b) => s + Number(b.stock || 0), 0);
  const revenue = orders.reduce((s, o) => s + Number(o.totalAmount || 0), 0);

  return (
    <main className="mx-auto max-w-6xl px-5 pt-10">
      <p className="text-[11px] font-bold uppercase tracking-[.3em] text-brass">Behind the counter</p>
      <h1 className="mt-1 text-4xl font-bold">Admin Desk</h1>
      <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-y-2 border-ink py-4">
        {[['Books', books.length], ['Units in stock', totalStock],
          ['Customer orders', orders.length], ['Order value', `Rs. ${revenue.toLocaleString()}`]
        ].map(([label, value]) => (
          <div key={label}>
            <p className="serif text-2xl font-bold">{value}</p>
            <p className="text-xs uppercase tracking-widest text-brass">{label}</p>
          </div>
        ))}
      </div>
      {message && <p className={`mt-4 font-semibold ${isError ? 'text-clay' : 'text-pine'}`}>{message}</p>}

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
