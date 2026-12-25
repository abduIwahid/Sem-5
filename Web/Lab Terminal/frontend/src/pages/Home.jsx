import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BookCard, { BookCover } from '../components/BookCard';
import { apiFetch } from '../api';

const CATEGORIES = [
  ['Fantasy', 'Dragons, rings and long journeys'],
  ['Programming', 'For people who build the web'],
  ['Database', 'Tables, queries and transactions'],
  ['Computer Science', 'Algorithms and the theory under it'],
  ['Self Help', 'Small habits, better days'],
];

export default function Home({ user }) {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/books?page=1&limit=50')
      .then((d) => setBooks(d.data))
      .catch((e) => setError(e.message));
  }, []);

  const featured = books.filter((b) => b.featured);
  const hero = featured[0] || books[0];
  const newArrivals = [...books].sort((a, b) => b.id - a.id).slice(0, 4);
  const staffPicks = books.filter((b) => b.category === 'Fantasy').slice(0, 4);

  return (
    <main>
      {/* Landing / masthead */}
      <section className="reveal mx-auto max-w-6xl px-5 pt-10">
        <p className="text-center text-[11px] font-bold uppercase tracking-[.35em] text-brass">
          Attock &middot; Open all week &middot; Cash on delivery
        </p>
        <h1 className="mt-3 text-center text-5xl font-bold leading-[1.05] sm:text-6xl">
          Good books,<br />honest prices.
        </h1>
        <div className="rule-double mx-auto mt-6 max-w-xl" />
        <p className="mx-auto mt-5 max-w-xl text-center leading-relaxed text-[#4c4638]">
          {user
            ? `Welcome back, ${user.name}. Your next read is probably already on our shelves.`
            : 'Browse the shelves, fill your cart, and we will pack your books the same day.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/books" className="bg-ink px-6 py-3 font-semibold text-paper hover:bg-pine">Browse all books</Link>
          <Link to="/books?category=Fantasy" className="border-2 border-ink px-6 py-3 font-semibold hover:bg-parchment">
            This week in Fantasy
          </Link>
        </div>
      </section>

      {error && <p className="mx-auto max-w-6xl px-5 pt-8 font-semibold text-clay">{error} — is the backend running on port 5000?</p>}

      {/* Book of the week */}
      {hero && (
        <section className="reveal mx-auto mt-14 grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[auto_1fr]">
          <Link to={`/books/${hero.id}`}>
            <span className="book-cover-wrap"><BookCover book={hero} className="h-80 w-56 -rotate-2" /></span>
          </Link>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.3em] text-clay">Book of the week</p>
            <h2 className="mt-2 text-4xl font-bold leading-tight">{hero.title}</h2>
            <p className="mt-1 italic text-[#6b6252]">by {hero.author}</p>
            <p className="mt-4 max-w-lg leading-relaxed text-[#4c4638]">{hero.description}</p>
            <p className="serif mt-4 text-2xl font-bold">Rs. {Number(hero.price).toLocaleString()}</p>
            <Link to={`/books/${hero.id}`} className="mt-3 inline-block font-bold text-pine underline underline-offset-4 hover:text-clay">
              Read more and order →
            </Link>
          </div>
        </section>
      )}

      {/* Featured shelf */}
      {featured.length > 0 && (
        <section className="reveal mx-auto mt-16 max-w-6xl px-5">
          <div className="flex items-end justify-between border-b-2 border-ink pb-2">
            <h2 className="text-3xl font-bold">Featured on the front table</h2>
            <Link to="/books" className="text-sm font-bold text-pine hover:text-clay">See everything →</Link>
          </div>
          <div className="grid gap-x-10 lg:grid-cols-2">
            {featured.map((book) => <BookCard key={book.id} book={book} large />)}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="reveal mt-16 bg-parchment py-12">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold">Walk the aisles</h2>
          <div className="mt-6 grid gap-px bg-[#d8c9a8] sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map(([name, note]) => (
              <Link key={name} to={`/books?category=${encodeURIComponent(name)}`}
                className="bg-parchment p-5 transition hover:bg-paper">
                <p className="serif text-xl font-bold">{name}</p>
                <p className="mt-1 text-sm text-[#6b6252]">{note}</p>
                <p className="mt-3 text-sm font-bold text-clay">
                  {books.filter((b) => b.category === name).length} titles →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New arrivals + staff picks, different rhythm */}
      <section className="reveal mx-auto mt-16 grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <div>
          <h2 className="border-b-2 border-ink pb-2 text-3xl font-bold">Just arrived</h2>
          {newArrivals.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
        <div>
          <h2 className="border-b-2 border-ink pb-2 text-3xl font-bold">Staff picks: Fantasy</h2>
          {staffPicks.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
      </section>

      <section className="reveal mx-auto mt-16 max-w-3xl px-5 text-center">
        <p className="serif text-2xl italic leading-relaxed">
          “A reader lives a thousand lives before he dies. The man who never reads lives only one.”
        </p>
        <p className="mt-3 text-sm uppercase tracking-[.25em] text-brass">— George R. R. Martin</p>
      </section>
    </main>
  );
}
