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

  async function load() {
    const booksData = await apiFetch('/api/books?page=1&limit=50');
    setBooks(booksData.data);
    const ordersData = await apiFetch('/api/orders/all').catch(() => ({ data: [] }));
    setOrders(ordersData.data);
  }

  useEffect(() => { load().catch((err) => setMessage(err.message)); }, []);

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
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await apiFetch(`/api/books/${id}`, { method: 'DELETE' });
      setMessage('Book deleted successfully');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <main className="page">
      <h1>Admin — Manage Books</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>Title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></label>
        <label>Author<input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} required /></label>
        <label>Category<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required /></label>
        <label>Price<input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required /></label>
        <label>Stock<input type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required /></label>
        <button type="submit">{editingId ? 'Update Book' : 'Add Book'}</button>
        {message && <p className="message">{message}</p>}
      </form>

      <h2>Books</h2>
      {books.map((book) => (
        <div key={book.id} className="admin-row">
          <span>{book.title} — {book.author} — Rs. {book.price} — Stock {book.stock}</span>
          <span>
            <button onClick={() => { setEditingId(book.id); setForm(book); }}>Edit</button>
            <button onClick={() => handleDelete(book.id)}>Delete</button>
          </span>
        </div>
      ))}

      <h2>Customer Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((order) => (
        <p key={order.id}>
          Order #{order.id} by {order.customer ? order.customer.name : order.customerId} — Rs. {order.totalAmount} — {order.status}
        </p>
      ))}
    </main>
  );
}
