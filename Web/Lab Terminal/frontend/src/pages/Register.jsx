import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

const field = 'mt-1.5 w-full border border-[#cbb99f] bg-[#fffdf6] px-3 py-2.5';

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
    <main className="mx-auto max-w-md px-5 pt-16">
      <p className="text-center text-[11px] font-bold uppercase tracking-[.3em] text-brass">Join the shop</p>
      <h1 className="mt-2 text-center text-4xl font-bold">Create your account</h1>
      <p className="mt-2 text-center text-[#6b6252]">One account for ordering, tracking and reviews.</p>
      <form onSubmit={handleSubmit} className="mt-8 border-t-2 border-ink pt-6">
        <label className="text-sm font-semibold">Name
          <input placeholder="Your full name" value={name}
            onChange={(e) => setName(e.target.value)} required className={field} />
        </label>
        <label className="mt-4 block text-sm font-semibold">Email
          <input type="email" placeholder="you@example.com" value={email}
            onChange={(e) => setEmail(e.target.value)} required className={field} />
        </label>
        <label className="mt-4 block text-sm font-semibold">Password
          <input type="password" placeholder="At least 6 characters" value={password}
            onChange={(e) => setPassword(e.target.value)} required className={field} />
        </label>
        {error && <p className="mt-4 bg-[#f3ddd2] px-3 py-2 text-sm font-semibold text-clay">{error}</p>}
        <button type="submit" className="mt-6 w-full bg-ink py-3 font-bold text-paper hover:bg-pine">Register</button>
        <p className="mt-5 text-center text-sm">
          Already a member? <Link to="/login" className="font-bold text-pine underline underline-offset-4">Log in</Link>
        </p>
      </form>
    </main>
  );
}
