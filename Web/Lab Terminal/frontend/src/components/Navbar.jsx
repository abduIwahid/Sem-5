// Q5: Navbar displays navigation links.
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  async function handleLogout() {
    await apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setUser(null);
    navigate('/');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-mark" aria-hidden="true">&#128218;</span>
        <span>Online Bookstore<small>Read &middot; Order &middot; Repeat</small></span>
      </Link>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/books">Books</NavLink>
        {user && <NavLink to="/orders">My Orders</NavLink>}
        {user && user.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        {user ? (
          <>
            <span className="nav-user">{user.name} ({user.role})</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
