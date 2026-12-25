// Q6: useParams retrieves the selected book ID from the URL.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import OrderForm from '../components/OrderForm';
import { coverClass, stockInfo } from '../components/BookCard';
import { apiFetch } from '../api';

export default function BookDetails({ user }) {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch(`/api/books/${id}`)
      .then((data) => setBook(data.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main className="page">
        <div className="state-box"><div className="spinner" /><strong>Loading book...</strong></div>
      </main>
    );
  }
  if (error) return <main className="page"><p className="error">{error}</p></main>;
  if (!book) return null;

  const stock = stockInfo(book.stock);

  return (
    <main className="page">
      <Link className="back-link" to="/books">&larr; Back to Books</Link>
      <div className="details-layout">
        <div className={`book-cover details-cover ${coverClass(book)}`}>
          <h1 className="cover-title">{book.title}</h1>
          <p className="cover-author">by {book.author}</p>
        </div>
        <div className="details-info">
          <div className="book-meta" style={{ justifyContent: 'flex-start' }}>
            <p className="book-category">{book.category}</p>
            <span className={`stock-pill ${stock.className}`}>{stock.label}</span>
          </div>
          <h1 style={{ marginTop: 14 }}>{book.title}</h1>
          <p className="page-sub">by {book.author}</p>
          <p className="book-price">Rs. {Number(book.price).toLocaleString()}</p>
          <div className="order-panel">
            <h2>Place Your Order</h2>
            <p className="page-sub">Choose a quantity and confirm. Your order is saved and shown under My Orders.</p>
            <OrderForm book={book} user={user} />
          </div>
        </div>
      </div>
    </main>
  );
}
