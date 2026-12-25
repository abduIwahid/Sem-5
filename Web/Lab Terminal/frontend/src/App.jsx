// Q6: React Router routes /, /books, /books/:id, /orders
// plus login, register and admin pages.
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Books from './pages/Books';
import BookDetails from './pages/BookDetails';
import Orders from './pages/Orders';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import { apiFetch } from './api';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    apiFetch('/api/auth/me')
      .then((data) => setUser(data.data))
      .catch(() => setUser(null));
  }, []);

  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<BookDetails user={user} />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
      <Footer />
    </>
  );
}
