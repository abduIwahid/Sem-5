import { Link } from 'react-router-dom';

export default function Home({ user }) {
  return (
    <main className="page">
      <h1>Welcome to the Online Bookstore</h1>
      <p>
        Browse available books, search by title or category, and place orders.
        {user ? ` Logged in as ${user.name} (${user.role}).` : ' Log in to place an order.'}
      </p>
      <Link className="button-link" to="/books">Browse Books</Link>
    </main>
  );
}
