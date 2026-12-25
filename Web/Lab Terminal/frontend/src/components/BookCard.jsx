// Q5: BookCard receives book information through props and
// displays title, author, price and category.
import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <p className="book-category">{book.category}</p>
      <h3>{book.title}</h3>
      <p>by {book.author}</p>
      <p className="book-price">Rs. {book.price}</p>
      <p>{book.stock > 0 ? `In stock: ${book.stock}` : 'Out of stock'}</p>
      <Link to={`/books/${book.id}`}>View Details</Link>
    </article>
  );
}
