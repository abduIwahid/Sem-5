// Q5: Navbar displays navigation links, cart and profile.
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';
import { useCart } from '../context/CartContext';

const linkClass = ({ isActive }) =>
  `px-2 py-1 text-sm ${isActive ? 'font-bold text-brass underline underline-offset-4' : 'text-paper/85 hover:text-paper'}`;

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const { count, notice } = useCart();

  async function handleLogout() {
    await apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setUser(null);
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 bg-ink text-paper shadow-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3">
        <Link to="/" className="mr-2 leading-none">
          <span className="serif block text-[22px] font-bold tracking-tight">The Corner Bookshop</span>
          <span className="text-[10px] uppercase tracking-[.28em] text-brass">Est. for readers, by readers</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/books" className={linkClass}>Browse Books</NavLink>
          {user && <NavLink to="/orders" className={linkClass}>Track Orders</NavLink>}
          {user && user.role === 'admin' && <NavLink to="/admin" className={linkClass}>Admin Desk</NavLink>}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link to="/cart" className="relative bg-pine px-3 py-2 text-sm font-semibold hover:bg-moss">
            Cart
            {count > 0 && (
              <span key={count} className="cart-badge absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-clay px-1 text-[11px] font-bold">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link to="/profile" className="text-sm text-paper/90 hover:text-brass">
                {user.name} <span className="text-paper/50">({user.role})</span>
              </Link>
              <button onClick={handleLogout} className="border border-paper/40 px-3 py-1.5 text-sm hover:bg-paper hover:text-ink">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <Link to="/register" className="bg-brass px-3 py-2 text-sm font-bold text-ink hover:bg-paper">
                Join the shop
              </Link>
            </>
          )}
        </div>
      </div>
      {notice && (
        <div className="notice-bar bg-brass px-5 py-2 text-center text-sm font-semibold text-ink">{notice}</div>
      )}
    </header>
  );
}
