import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Profile({ user, setUser }) {
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/auth/profile')
      .then((d) => { setProfile(d.data); setName(d.data.name); })
      .catch((e) => setError(e.message));
    apiFetch('/api/orders').then((d) => setOrders(d.data.slice(0, 3))).catch(() => {});
  }, []);

  async function saveName(e) {
    e.preventDefault();
    try {
      const data = await apiFetch('/api/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({ name }),
      });
      setUser(data.data);
      setProfile((p) => ({ ...p, name: data.data.name }));
      setMessage(data.message);
    } catch (err) {
      setMessage(err.message);
    }
  }

  if (error) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="text-4xl font-bold">Your profile</h1>
        <p className="mt-3 text-[#6b6252]">Log in to see your account, orders and reviews.</p>
        <Link to="/login" className="mt-6 inline-block bg-ink px-6 py-3 font-semibold text-paper hover:bg-pine">Login</Link>
      </main>
    );
  }
  if (!profile) return <main className="mx-auto max-w-4xl px-5 py-16 italic text-[#6b6252]">Loading profile...</main>;

  return (
    <main className="mx-auto max-w-4xl px-5 pt-10">
      <div className="flex flex-wrap items-center gap-5">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-pine serif text-4xl font-bold text-paper">
          {profile.name.charAt(0)}
        </span>
        <div>
          <h1 className="text-4xl font-bold">{profile.name}</h1>
          <p className="mt-1 text-[#6b6252]">{profile.email} &middot; {profile.role}</p>
        </div>
        <div className="ml-auto flex gap-8 text-center">
          <div><p className="serif text-3xl font-bold">{profile.orderCount}</p><p className="text-xs uppercase tracking-widest text-brass">Orders</p></div>
          <div><p className="serif text-3xl font-bold">{profile.reviewCount}</p><p className="text-xs uppercase tracking-widest text-brass">Reviews</p></div>
        </div>
      </div>

      <section className="mt-12 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="border-b-2 border-ink pb-2 text-2xl font-bold">Account details</h2>
          <form onSubmit={saveName} className="mt-5">
            <label className="text-sm font-semibold">Display name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required
              className="mt-1.5 w-full border border-[#cbb99f] bg-[#fffdf6] px-3 py-2.5" />
            <label className="mt-4 block text-sm font-semibold">Email</label>
            <input value={profile.email} disabled
              className="mt-1.5 w-full border border-[#ddd0b8] bg-parchment px-3 py-2.5 text-[#8a7f68]" />
            <button type="submit" className="mt-5 bg-ink px-5 py-2.5 font-semibold text-paper hover:bg-pine">
              Save changes
            </button>
            {message && <p className="mt-3 text-sm font-semibold text-pine">{message}</p>}
          </form>
        </div>
        <div>
          <h2 className="border-b-2 border-ink pb-2 text-2xl font-bold">Recent orders</h2>
          {orders.length === 0 && <p className="mt-5 italic text-[#6b6252]">Nothing ordered yet.</p>}
          {orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between border-b border-[#ddd0b8] py-4">
              <span>
                <span className="font-bold">Order #{order.id}</span>
                <span className="block text-sm text-[#8a7f68]">{new Date(order.orderDate).toLocaleDateString()}</span>
              </span>
              <span className="text-right">
                <span className="block font-bold">Rs. {Number(order.totalAmount).toLocaleString()}</span>
                <span className="text-sm font-semibold text-pine">{order.status}</span>
              </span>
            </div>
          ))}
          <Link to="/orders" className="mt-4 inline-block font-bold text-pine underline underline-offset-4 hover:text-clay">
            Track all orders →
          </Link>
        </div>
      </section>
    </main>
  );
}
