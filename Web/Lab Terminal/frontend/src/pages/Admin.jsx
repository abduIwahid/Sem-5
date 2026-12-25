// Admin page: add, update, delete books and view customer
// orders. Backend restricts these routes with isAdmin (Q2).
import { useEffect, useState } from 'react';
import { apiFetch } from '../api';

const emptyForm = { title: '', author: '', category: 'Programming', price: '', stock: '' };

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

  useEffect(() => {
    load().catch((err) => { setIsError(true); setMessage(err.message); });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const body = JSON.stringify({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      if (editingId) {
        await apiFetch(`/api/books/${editingId}`, { method: 'PUT', body });
        setMessage('Book updated successfully');
      } else {
        await apiFetch('/api/books', { method: 'POST', body });
        setMessage('Book added successfully');
      }
      setIsError(false);
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await apiFetch(`/api/books/${id}`, { method: 'DELETE' });
      setIsError(false);
      setMessage('Book deleted successfully');
      load();
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    }
  }

  const totalStock = books.reduce((sum, book) => sum + Number(book.stock || 0), 0);
  const revenue = orders.reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

  return (
    <main className="page">
      <h1>Admin Dashboard</h1>
      <p className="page-sub">Add, update or remove books, and keep an eye on customer orders.</p>
      <div className="stat-row">
        <div className="stat-chip"><strong>{books.length}</strong><span>Books</span></div>
        <div className="stat-chip"><strong>{totalStock}</strong><span>Units in Stock</span></div>
        <div className="stat-chip"><strong>{orders.length}</strong><span>Customer Orders</span></div>
        <div className="stat-chip"><strong>Rs. {revenue.toLocaleString()}</strong><span>Order Value</span></div>
      </div>
      {message && <p className={isError ? 'error' : 'message'} style={{ margin: '14px 0' }}>{message}</p>}

      <div className="admin-grid">
        <section className="admin-panel">
          <h2>{editingId ? 'Update Book' : 'Add New Book'}</h2>
          <form className="form" onSubmit={handleSubmit}>
            <label>Title<input placeholder="Book title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></label>
            <label>Author<input placeholder="Author name" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} required /></label>
            <label>
              Category
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
                <option value="Programming">Programming</option>
                <option value="Database">Database</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Self Help">Self Help</option>
              </select>
            </label>
            <div className="form-row">
              <label>Price (Rs.)<input type="number" min="0" placeholder="1500" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required /></label>
              <label>Stock<input type="number" min="0" placeholder="10" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required /></label>
            </div>
            <button type="submit">{editingId ? 'Update Book' : 'Add Book'}</button>
            {editingId && (
              <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
                Cancel Editing
              </button>
            )}
          </form>
        </section>

        <section>
          <h2 style={{ marginTop: 0 }}>Books</h2>
          {books.length === 0 && <div className="state-box"><strong>No books yet</strong>Add the first book from the form.</div>}
          {books.map((book) => (
            <div key={book.id} className="admin-row">
              <span>
                <span className="book-name">{book.title}</span>
                <br />
                <span className="book-sub">{book.author} &middot; {book.category} &middot; Rs. {Number(book.price).toLocaleString()} &middot; Stock {book.stock}</span>
              </span>
              <span className="admin-actions">
                <button className="secondary" onClick={() => { setEditingId(book.id); setForm(book); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Edit</button>
                <button className="danger" onClick={() => handleDelete(book.id)}>Delete</button>
              </span>
            </div>
          ))}

          <h2>Customer Orders</h2>
          {orders.length === 0 && <div className="state-box"><strong>No orders yet</strong>Customer orders will appear here.</div>}
          {orders.map((order) => (
            <div key={order.id} className="admin-row">
              <span>
                <span className="book-name">Order #{order.id}</span>
                <br />
                <span className="book-sub">by {order.customer ? order.customer.name : order.customerId} &middot; Rs. {Number(order.totalAmount).toLocaleString()}</span>
              </span>
              <span className={`status-badge status-${String(order.status).toLowerCase()}`}>{order.status}</span>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
