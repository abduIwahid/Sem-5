// Q6: useEffect fetches books when the page loads; useState
// stores books and manages loading and error states.
import { useEffect, useState } from 'react';
import BookList from '../components/BookList';
import SearchBar from '../components/SearchBar';
import { apiFetch } from '../api';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 6;

  useEffect(() => {
    async function fetchBooks() {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams({ page, limit });
        if (search) params.append('search', search);
        if (category) params.append('category', category);
        const data = await apiFetch(`/api/books?${params.toString()}`);
        setBooks(data.data);
        setTotalPages(data.pagination.totalPages || 1);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBooks();
  }, [search, category, page]);

  return (
    <main className="page">
      <h1>All Books</h1>
      <p className="page-sub">Search by title or filter by category, then open a book to place your order.</p>
      <SearchBar
        search={search}
        setSearch={(v) => { setSearch(v); setPage(1); }}
        category={category}
        setCategory={(v) => { setCategory(v); setPage(1); }}
      />
      {loading && (
        <div className="state-box"><div className="spinner" /><strong>Loading books...</strong>Fetching the latest catalogue.</div>
      )}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <BookList books={books} />}
      {totalPages > 1 && (
        <div className="pagination">
          <button className="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              className={`page-num${num === page ? ' current' : ''}`}
              onClick={() => setPage(num)}
              aria-current={num === page ? 'page' : undefined}
            >
              {num}
            </button>
          ))}
          <button className="secondary" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </main>
  );
}
