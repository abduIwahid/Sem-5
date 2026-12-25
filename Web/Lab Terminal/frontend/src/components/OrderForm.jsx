// Q5/Q6: OrderForm accepts quantity, adds to cart or places a
// direct order (POST to Express API) and redirects with useNavigate.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';
import { useCart } from '../context/CartContext';

export default function OrderForm({ book, user }) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const qty = Math.max(1, Math.min(book.stock || 1, Number(quantity) || 1));

  async function buyNow(e) {
    e.preventDefault();
    if (!user) { setIsError(true); setMessage('Please log in first to place an order.'); return; }
    try {
      const data = await apiFetch('/api/orders', {
        method: 'POST',
        body: JSON.stringify({ bookId: book.id, quantity: qty }),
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
    <form onSubmit={buyNow}>
      <label className="text-sm font-semibold">Quantity</label>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" onClick={() => setQuantity(qty - 1)} disabled={qty <= 1}
          className="h-10 w-10 border border-ink/40 text-lg hover:bg-parchment disabled:opacity-40">−</button>
        <input type="number" min="1" max={book.stock} value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="h-10 w-16 border border-[#cbb99f] bg-[#fffdf6] text-center" />
        <button type="button" onClick={() => setQuantity(qty + 1)} disabled={qty >= book.stock}
          className="h-10 w-10 border border-ink/40 text-lg hover:bg-parchment disabled:opacity-40">+</button>
        <span className="ml-2 serif text-lg font-bold">
          Rs. {(book.price * qty).toLocaleString()}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => addToCart(book, qty)} disabled={book.stock <= 0}
          className="bg-pine px-5 py-2.5 font-semibold text-paper hover:bg-ink disabled:bg-[#b9a894]">
          Add to Cart
        </button>
        {user ? (
          <button type="submit" disabled={book.stock <= 0}
            className="bg-clay px-5 py-2.5 font-semibold text-paper hover:bg-ink disabled:bg-[#b9a894]">
            {book.stock <= 0 ? 'Out of Stock' : 'Buy Now'}
          </button>
        ) : (
          <Link to="/login" className="bg-clay px-5 py-2.5 font-semibold text-paper hover:bg-ink">
            Log in to Buy
          </Link>
        )}
      </div>
      {message && <p className={`mt-3 text-sm font-semibold ${isError ? 'text-clay' : 'text-pine'}`}>{message}</p>}
    </form>
  );
}
