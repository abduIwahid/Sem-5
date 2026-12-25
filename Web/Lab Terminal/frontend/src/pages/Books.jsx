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
      <SearchBar
        search={search}
        setSearch={(v) => { setSearch(v); setPage(1); }}
        category={category}
        setCategory={(v) => { setCategory(v); setPage(1); }}
      />
      {loading && <p>Loading books...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <BookList books={books} />}
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </main>
  );
}
