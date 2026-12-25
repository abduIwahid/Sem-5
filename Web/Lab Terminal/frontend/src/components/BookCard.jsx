// Q5: BookCard receives book information through props and
// displays title, author, price and category.
import { Link } from 'react-router-dom';

// Pick a stable cover colour from the book id/title.
export function coverClass(book) {
  const seed = String(book.id ?? book.title ?? '').split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return `cover-${seed % 6}`;
}

export function stockInfo(stock) {
  if (stock <= 0) return { label: 'Out of stock', className: 'stock-out' };
  if (stock <= 5) return { label: `Only ${stock} left`, className: 'stock-low' };
  return { label: `In stock: ${stock}`, className: 'stock-in' };
}

export default function BookCard({ book }) {
  const stock = stockInfo(book.stock);
  return (
    <article className="book-card">
      <div className={`book-cover ${coverClass(book)}`}>
        <h3 className="cover-title">{book.title}</h3>
        <p className="cover-author">by {book.author}</p>
      </div>
      <div className="book-body">
        <div className="book-meta">
          <p className="book-category">{book.category}</p>
          <span className={`stock-pill ${stock.className}`}>{stock.label}</span>
        </div>
        <p className="book-price">Rs. {Number(book.price).toLocaleString()}</p>
        <Link className="details-link" to={`/books/${book.id}`}>View Details</Link>
      </div>
    </article>
  );
}
