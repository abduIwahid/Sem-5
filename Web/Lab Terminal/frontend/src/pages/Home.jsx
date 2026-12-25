import { Link } from 'react-router-dom';

const categories = [
  { name: 'Programming', note: 'JavaScript, clean code and more' },
  { name: 'Database', note: 'SQL, design and systems' },
  { name: 'Computer Science', note: 'Algorithms and core concepts' },
  { name: 'Fantasy', note: 'Epic worlds and adventures' },
];

export default function Home({ user }) {
  return (
    <main className="page">
      <section className="hero">
        <p className="hero-eyebrow">Online Bookstore Management System</p>
        <h1 className="hero-title">Find your next<br />great read.</h1>
        <p className="lead">
          Browse available books, search by title or category, and place orders.
          {user ? ` Logged in as ${user.name} (${user.role}).` : ' Log in to place an order.'}
        </p>
        <div className="hero-actions">
          <Link className="button-link" to="/books">Browse Books</Link>
          {user
            ? <Link className="button-link ghost" to="/orders">My Orders</Link>
            : <Link className="button-link ghost" to="/register">Create Account</Link>}
        </div>
        <div className="hero-stats">
          <span>Search by title</span>
          <span>Filter by category</span>
          <span>Live stock</span>
          <span>Secure login</span>
        </div>
      </section>

      <h2>Browse by Category</h2>
      <div className="category-row">
        {categories.map((cat) => (
          <Link key={cat.name} className="category-tile" to="/books">
            <strong>{cat.name}</strong>
            <span>{cat.note}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
