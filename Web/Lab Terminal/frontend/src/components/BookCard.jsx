// Q5: BookCard receives book information through props and
// displays cover, title, author, price and category.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const spineColours = ['#2e4a34', '#7a3b2e', '#8a6d2f', '#33475b', '#5b3a5e', '#6b4f2a'];
export function coverClass(book) { return ''; }
export function stockInfo(stock) {
  if (stock <= 0) return { label: 'Out of stock', className: 'text-clay' };
  if (stock <= 5) return { label: `Only ${stock} left`, className: 'text-brass' };
  return { label: `In stock (${stock})`, className: 'text-moss' };
}

export function BookCover({ book, className = '' }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [book.coverImage]);
  if (book.coverImage && !failed) {
    return (
      <img src={book.coverImage} alt={`Cover of ${book.title}`}
        className={`book-cover-img object-cover book-shadow ${className}`}
        onError={() => setFailed(true)} loading="lazy" />
    );
  }
  const colour = spineColours[(book.id || book.title.length) % spineColours.length];
  return (
    <div className={`book-cover-fallback book-shadow flex flex-col justify-between p-4 text-[#f7f1e5] ${className}`}
      style={{ backgroundColor: colour, borderLeft: '6px solid rgba(0,0,0,.35)' }}>
      <p className="text-[11px] uppercase tracking-[.2em] opacity-80">{book.category}</p>
      <div>
        <p className="serif text-lg leading-snug">{book.title}</p>
        <p className="mt-2 text-sm opacity-85">{book.author}</p>
      </div>
    </div>
  );
}

export default function BookCard({ book, large = false }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  function handleAdd() {
    addToCart(book);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }
  const stock = stockInfo(book.stock);
  return (
    <article className="book-card reveal group flex gap-4 border-b border-[#ddd0b8] py-5">
      <Link to={`/books/${book.id}`} className="book-cover-wrap shrink-0">
        <BookCover book={book} className={`${large ? 'h-52 w-36' : 'h-40 w-28'} transition group-hover:-translate-y-1`} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-[11px] font-bold uppercase tracking-[.18em] text-brass">{book.category}</p>
        <Link to={`/books/${book.id}`} className="serif mt-1 text-xl leading-tight text-ink hover:text-pine">
          {book.title}
        </Link>
        <p className="mt-1 text-sm text-[#6b6252]">by {book.author}</p>
        {large && book.description && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4c4638]">{book.description}</p>}
        <div className="mt-auto pt-3">
          <p className="serif text-lg font-bold">Rs. {Number(book.price).toLocaleString()}</p>
          <p className={`text-xs font-semibold ${stock.className}`}>{stock.label}</p>
          <button
            onClick={handleAdd}
            disabled={book.stock <= 0}
            className="mt-2 bg-pine px-4 py-2 text-sm font-semibold text-paper transition hover:bg-ink disabled:cursor-not-allowed disabled:bg-[#b9a894]"
          >
            {added ? 'Added to cart \u2713' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
