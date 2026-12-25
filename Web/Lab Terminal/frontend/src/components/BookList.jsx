// Q5: BookList displays multiple books using map().
import BookCard from './BookCard';

export default function BookList({ books }) {
  if (books.length === 0) return <p>No books found.</p>;
  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
