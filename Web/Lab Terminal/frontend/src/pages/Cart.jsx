import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { BookCover } from '../components/BookCard';
import { apiFetch } from '../api';

export default function Cart({ user }) {
  const { items, total, removeFromCart, setQuantity, clearCart } = useCart();
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [placing, setPlacing] = useState(false);
  const navigate = useNavigate();
  const delivery = total >= 3000 || total === 0 ? 0 : 250;

  async function checkout() {
    if (!user) { navigate('/login'); return; }
    setPlacing(true);
    try {
      const data = await apiFetch('/api/orders/checkout', {
        method: 'POST',
        body: JSON.stringify({ items: items.map((i) => ({ bookId: i.bookId, quantity: i.quantity })) }),
      });
      clearCart();
      setIsError(false);
      setMessage(`${data.message} Order #${data.data.id} is now Pending — track it under My Orders.`);
      setTimeout(() => navigate('/orders'), 1400);
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    } finally {
      setPlacing(false);
    }
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-20 text-center">
        <h1 className="text-4xl font-bold">Your cart is empty</h1>
        <p className="mt-3 text-[#6b6252]">Every good story starts with a first book.</p>
        <Link to="/books" className="mt-6 inline-block bg-ink px-6 py-3 font-semibold text-paper hover:bg-pine">
          Browse books
        </Link>
        {message && <p className={`mt-6 font-semibold ${isError ? 'text-clay' : 'text-pine'}`}>{message}</p>}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 pt-10">
      <h1 className="text-4xl font-bold">Your cart</h1>
      <p className="mt-2 text-[#6b6252]">Check the pile, adjust quantities, then check out. Cash on delivery.</p>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          {items.map((item) => (
            <article key={item.bookId} className="flex gap-4 border-b border-[#ddd0b8] py-5">
              <BookCover book={{ id: item.bookId, title: item.title, author: item.author, coverImage: item.coverImage, category: '' }}
                className="h-32 w-24 shrink-0" />
              <div className="flex flex-1 flex-col">
                <Link to={`/books/${item.bookId}`} className="serif text-xl font-bold hover:text-pine">{item.title}</Link>
                <p className="text-sm text-[#6b6252]">by {item.author}</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                  <span className="flex items-center gap-1">
                    <button onClick={() => setQuantity(item.bookId, item.quantity - 1)}
                      className="h-8 w-8 border border-ink/40 hover:bg-parchment">−</button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button onClick={() => setQuantity(item.bookId, item.quantity + 1)}
                      className="h-8 w-8 border border-ink/40 hover:bg-parchment">+</button>
                  </span>
                  <button onClick={() => removeFromCart(item.bookId)}
                    className="text-sm font-semibold text-clay hover:underline">Remove</button>
                  <span className="serif ml-auto text-lg font-bold">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            </article>
          ))}
          <button onClick={clearCart} className="mt-4 text-sm font-semibold text-clay hover:underline">
            Empty the whole cart
          </button>
        </div>

        <aside className="h-fit border-t-4 border-ink bg-parchment p-6">
          <h2 className="text-2xl font-bold">Checkout</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>Rs. {total.toLocaleString()}</dd></div>
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd>{delivery === 0 ? 'Free (orders Rs. 3,000+)' : `Rs. ${delivery}`}</dd>
            </div>
            <div className="flex justify-between border-t border-[#cbb99f] pt-3 text-base font-bold">
              <dt>Total to pay</dt><dd>Rs. {(total + delivery).toLocaleString()}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs leading-relaxed text-[#6b6252]">
            Book prices are saved with your order. Delivery is collected in cash when your parcel arrives.
          </p>
          <button onClick={checkout} disabled={placing}
            className="mt-5 w-full bg-clay py-3 font-bold text-paper hover:bg-ink disabled:bg-[#b9a894]">
            {placing ? 'Placing order...' : user ? 'Place order' : 'Log in to check out'}
          </button>
          {message && <p className={`mt-3 text-sm font-semibold ${isError ? 'text-clay' : 'text-pine'}`}>{message}</p>}
        </aside>
      </div>
    </main>
  );
}
