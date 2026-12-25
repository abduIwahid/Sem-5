// Q5/Q6: OrderForm accepts book quantity and customer order
// details, sends a POST request to the Express API, shows
// success/error message and redirects with useNavigate.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function OrderForm({ book, user }) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();

  function changeQuantity(next) {
    const value = Math.max(1, Math.min(book.stock || 1, Number(next) || 1));
    setQuantity(value);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) {
      setIsError(true);
      setMessage('Please log in first to place an order.');
      return;
    }
    try {
      const data = await apiFetch('/api/orders', {
        method: 'POST',
        body: JSON.stringify({ bookId: book.id, quantity: Number(quantity) }),
      });
      setIsError(false);
      setMessage(data.message);
      setTimeout(() => navigate('/orders'), 800);
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    }
  }

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <label>
        Quantity
        <span className="qty-row">
          <button type="button" className="secondary" onClick={() => changeQuantity(Number(quantity) - 1)} disabled={Number(quantity) <= 1} aria-label="Decrease quantity">&minus;</button>
          <input
            type="number"
            min="1"
            max={book.stock}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <button type="button" className="secondary" onClick={() => changeQuantity(Number(quantity) + 1)} disabled={Number(quantity) >= book.stock} aria-label="Increase quantity">+</button>
        </span>
      </label>
      <p className="order-total"><span>Total</span><span>Rs. {(book.price * Number(quantity || 0)).toLocaleString()}</span></p>
      {user ? (
        <button type="submit" disabled={book.stock === 0}>
          {book.stock === 0 ? 'Out of Stock' : 'Place Order'}
        </button>
      ) : (
        <Link className="button-link" to="/login" style={{ textAlign: 'center' }}>Log in to Place Order</Link>
      )}
      {message && <p className={isError ? 'error' : 'message'}>{message}</p>}
    </form>
  );
}
