// Q6: useParams retrieves the selected book ID from the URL.
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import OrderForm from '../components/OrderForm';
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

  if (loading) return <main className="page"><p>Loading...</p></main>;
  if (error) return <main className="page"><p className="error">{error}</p></main>;
  if (!book) return null;

  return (
    <main className="page">
      <p className="book-category">{book.category}</p>
      <h1>{book.title}</h1>
      <p>by {book.author}</p>
      <p className="book-price">Rs. {book.price}</p>
      <p>{book.stock > 0 ? `In stock: ${book.stock}` : 'Out of stock'}</p>
      <OrderForm book={book} user={user} />
    </main>
  );
}
