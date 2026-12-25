// Q5: Footer displays bookstore information.
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="serif text-2xl font-bold">The Corner Bookshop</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/70">
            A small shop with strong opinions about books. Order online,
            track your parcel, and tell us what you thought of the last chapter.
          </p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.25em] text-brass">Shelves</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li><Link className="hover:text-brass" to="/books?category=Fantasy">Fantasy</Link></li>
            <li><Link className="hover:text-brass" to="/books?category=Programming">Programming</Link></li>
            <li><Link className="hover:text-brass" to="/books?category=Database">Database</Link></li>
            <li><Link className="hover:text-brass" to="/books?category=Self%20Help">Self Help</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.25em] text-brass">Your account</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li><Link className="hover:text-brass" to="/cart">Your cart</Link></li>
            <li><Link className="hover:text-brass" to="/orders">Track orders</Link></li>
            <li><Link className="hover:text-brass" to="/profile">Profile</Link></li>
            <li><Link className="hover:text-brass" to="/login">Login</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15 px-5 py-4 text-center text-xs text-paper/50">
        Web Technologies (CSC336) Lab Terminal — React, Express, PostgreSQL, Sequelize
      </div>
    </footer>
  );
}
