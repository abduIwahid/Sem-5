// Q5: BookList displays multiple books using map().
import BookCard from './BookCard';

export default function BookList({ books }) {
  if (books.length === 0) {
    return (
      <div className="py-14 text-center">
        <p className="serif text-2xl">That shelf is empty.</p>
        <p className="mt-2 text-sm text-[#6b6252]">Try a different title or category.</p>
      </div>
    );
  }
  return (
    <div className="grid gap-x-10 md:grid-cols-2">
      {books.map((book) => <BookCard key={book.id} book={book} />)}
    </div>
  );
}
