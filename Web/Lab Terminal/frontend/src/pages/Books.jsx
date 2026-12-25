// Q6: useEffect fetches books when the page loads; useState
// stores books, loading, error, search, category, sort, page.
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookList from '../components/BookList';
import SearchBar from '../components/SearchBar';
import { apiFetch } from '../api';

export default function Books() {
  const [params] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(params.get('category') || '');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 6;

  useEffect(() => { setPage(1); }, [search, category, sort]);
  useEffect(() => { setCategory(params.get('category') || ''); }, [params]);

  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams({ page, limit, sort });
    if (search) query.set('search', search);
    if (category) query.set('category', category);
    apiFetch(`/api/books?${query}`)
      .then((data) => {
        setBooks(data.data);
        setTotalPages(data.pagination.totalPages || 1);
        setError('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, category, sort, page]);

  return (
    <main className="mx-auto max-w-6xl px-5 pt-10">
      <p className="text-[11px] font-bold uppercase tracking-[.3em] text-brass">The catalogue</p>
      <h1 className="mt-1 text-4xl font-bold">{category || 'All Books'}</h1>
      <p className="mt-2 text-[#6b6252]">Search by title, filter by shelf, sort however you like.</p>
      <div className="mt-6">
        <SearchBar search={search} setSearch={setSearch}
          category={category} setCategory={setCategory}
          sort={sort} setSort={setSort} />
      </div>
      {loading && <p className="py-14 text-center italic text-[#6b6252]">Fetching books from the back room...</p>}
      {error && <p className="py-8 font-semibold text-clay">{error}</p>}
      {!loading && !error && <BookList books={books} />}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <button onClick={() => setPage(page - 1)} disabled={page <= 1}
          className="border border-ink/40 px-4 py-2 text-sm font-semibold hover:bg-parchment disabled:opacity-40">
          ← Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button key={n} onClick={() => setPage(n)}
            className={`h-9 w-9 text-sm font-bold ${n === page ? 'bg-ink text-paper' : 'border border-ink/40 hover:bg-parchment'}`}>
            {n}
          </button>
        ))}
        <button onClick={() => setPage(page + 1)} disabled={page >= totalPages}
          className="border border-ink/40 px-4 py-2 text-sm font-semibold hover:bg-parchment disabled:opacity-40">
          Next →
        </button>
      </div>
    </main>
  );
}
