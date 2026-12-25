// Q5: BookList displays multiple books using map().
import BookCard from './BookCard';

export default function BookList({ books }) {
  if (books.length === 0) {
    return (
      <div className="state-box">
        <strong>No books found</strong>
        Try a different title or category.
      </div>
    );
  }
  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
