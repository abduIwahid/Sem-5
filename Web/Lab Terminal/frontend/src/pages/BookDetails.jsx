// Q6: useParams retrieves the selected book ID from the URL.
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import OrderForm from '../components/OrderForm';
import Stars from '../components/Stars';
import { BookCover, stockInfo } from '../components/BookCard';
import { apiFetch } from '../api';

export default function BookDetails({ user }) {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [average, setAverage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');

  const loadReviews = useCallback(() => {
    apiFetch(`/api/books/${id}/reviews`)
      .then((d) => { setReviews(d.data); setAverage(d.averageRating); })
      .catch(() => {});
  }, [id]);

  useEffect(() => {
    apiFetch(`/api/books/${id}`)
      .then((d) => setBook(d.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
    loadReviews();
  }, [id, loadReviews]);

  async function submitReview(e) {
    e.preventDefault();
    try {
      const data = await apiFetch(`/api/books/${id}/reviews`, {
        method: 'POST',
        body: JSON.stringify({ rating, comment }),
      });
      setReviewMsg(data.message);
      setComment('');
      loadReviews();
    } catch (err) {
      setReviewMsg(err.message);
    }
  }

  async function deleteReview(reviewId) {
    await apiFetch(`/api/books/${id}/reviews/${reviewId}`, { method: 'DELETE' }).catch(() => {});
    loadReviews();
  }

  if (loading) return <main className="mx-auto max-w-6xl px-5 py-16 italic text-[#6b6252]">Loading book...</main>;
  if (error) return <main className="mx-auto max-w-6xl px-5 py-16 font-semibold text-clay">{error}</main>;
  if (!book) return null;
  const stock = stockInfo(book.stock);

  return (
    <main className="mx-auto max-w-6xl px-5 pt-8">
      <Link to="/books" className="text-sm font-bold text-pine hover:text-clay">← Back to the shelves</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-[auto_1fr]">
        <BookCover book={book} className="h-96 w-64" />
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.25em] text-brass">{book.category}</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">{book.title}</h1>
          <p className="mt-2 italic text-[#6b6252]">by {book.author}</p>
          <div className="mt-3 flex items-center gap-2">
            <Stars value={average} />
            <span className="text-sm text-[#6b6252]">
              {reviews.length ? `${average} from ${reviews.length} reader${reviews.length > 1 ? 's' : ''}` : 'No reviews yet'}
            </span>
          </div>
          {book.description && (
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#3d382c]">{book.description}</p>
          )}
          <p className="serif mt-6 text-3xl font-bold">Rs. {Number(book.price).toLocaleString()}</p>
          <p className={`mt-1 text-sm font-semibold ${stock.className}`}>{stock.label}</p>
          <div className="mt-6 border-t-2 border-ink/70 pt-5">
            <OrderForm book={book} user={user} />
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="border-b-2 border-ink pb-2 text-3xl font-bold">What readers said</h2>
          {reviews.length === 0 && (
            <p className="py-8 italic text-[#6b6252]">Nobody has reviewed this one yet. Be the first.</p>
          )}
          {reviews.map((review) => (
            <article key={review.id} className="border-b border-[#ddd0b8] py-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pine font-bold text-paper">
                  {(review.customer?.name || '?').charAt(0)}
                </span>
                <div>
                  <p className="font-bold leading-tight">{review.customer?.name || 'Reader'}</p>
                  <p className="text-xs text-[#8a7f68]">{new Date(review.createdAt).toLocaleDateString()}</p>
                </div>
                <Stars value={review.rating} />
                {user && (user.role === 'admin' || review.customerId === user.id) && (
                  <button onClick={() => deleteReview(review.id)}
                    className="ml-auto text-sm font-semibold text-clay hover:underline">Delete</button>
                )}
              </div>
              <p className="mt-3 leading-relaxed text-[#3d382c]">{review.comment}</p>
            </article>
          ))}
        </div>
        <div>
          <h2 className="border-b-2 border-ink pb-2 text-3xl font-bold">Write a review</h2>
          {user ? (
            <form onSubmit={submitReview} className="mt-5">
              <p className="text-sm font-semibold">Your rating</p>
              <div className="mt-1"><Stars value={rating} onRate={setRating} /></div>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} required rows={4}
                placeholder="What did you think of this book?"
                className="mt-4 w-full border border-[#cbb99f] bg-[#fffdf6] p-3 text-sm" />
              <button type="submit" className="mt-3 bg-ink px-5 py-2.5 font-semibold text-paper hover:bg-pine">
                Post review
              </button>
              {reviewMsg && <p className="mt-3 text-sm font-semibold text-pine">{reviewMsg}</p>}
            </form>
          ) : (
            <p className="mt-5 text-[#4c4638]">
              <Link to="/login" className="font-bold text-pine underline underline-offset-4">Log in</Link>{' '}
              to rate and review this book.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
