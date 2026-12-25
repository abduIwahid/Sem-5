// Q6: React Router routes /, /books, /books/:id, /orders
// plus cart, profile, login, register and admin pages.
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Books from './pages/Books';
import BookDetails from './pages/BookDetails';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import { CartProvider } from './context/CartContext';
import { apiFetch } from './api';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    apiFetch('/api/auth/me')
      .then((data) => setUser(data.data))
      .catch(() => setUser(null));
  }, []);

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar user={user} setUser={setUser} />
        <div className="flex-1 pb-4">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetails user={user} />} />
            <Route path="/cart" element={<Cart user={user} />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register setUser={setUser} />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </CartProvider>
  );
}
