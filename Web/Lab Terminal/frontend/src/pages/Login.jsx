// Q2: Login form accepts email and password; backend verifies
// from PostgreSQL and creates an Express session.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setUser(data.data);
      navigate('/books');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page auth-wrap">
      <div className="form-panel">
        <h1>Welcome Back</h1>
        <p className="page-sub">Log in to browse, order and track your books.</p>
        <form className="form" onSubmit={handleSubmit}>
          <label>Email<input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          {error && <p className="error">{error}</p>}
          <button type="submit">Login</button>
          <p className="demo-hint">Demo admin: admin@bookstore.com / admin123<br />Demo customer: ali@example.com / customer123</p>
          <p className="form-alt">New here? <Link to="/register">Create an account</Link></p>
        </form>
      </div>
    </main>
  );
}
