// Q5: Footer displays bookstore information.
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">&#128218;</span>
            <span>Online Bookstore</span>
          </div>
          <p>Browse available books, search by title or category, and place your order in a few clicks.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/books">Books</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </div>
      <div className="footer-bottom">
        Web Technologies (CSC336) Lab Terminal &mdash; React, Express, PostgreSQL, Sequelize
      </div>
    </footer>
  );
}
