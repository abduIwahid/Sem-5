// Q5/Q6: OrderForm accepts book quantity and customer order
// details, sends a POST request to the Express API, shows
// success/error message and redirects with useNavigate.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function OrderForm({ book, user }) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) {
      setMessage('Please log in first to place an order.');
      return;
    }
    try {
      const data = await apiFetch('/api/orders', {
        method: 'POST',
        body: JSON.stringify({ bookId: book.id, quantity: Number(quantity) }),
      });
      setMessage(data.message);
      setTimeout(() => navigate('/orders'), 800);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <label>
        Quantity
        <input
          type="number"
          min="1"
          max={book.stock}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </label>
      <p>Total: Rs. {book.price * Number(quantity || 0)}</p>
      <button type="submit" disabled={book.stock === 0}>Place Order</button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}
