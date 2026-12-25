import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Register({ setUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const data = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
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
        <h1>Create Account</h1>
        <p className="page-sub">Register once, then order any book in a few clicks.</p>
        <form className="form" onSubmit={handleSubmit}>
          <label>Name<input placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label>Email<input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" placeholder="Choose a password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          {error && <p className="error">{error}</p>}
          <button type="submit">Register</button>
          <p className="form-alt">Already have an account? <Link to="/login">Log in</Link></p>
        </form>
      </div>
    </main>
  );
}
