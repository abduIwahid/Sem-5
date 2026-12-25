// Q5: SearchBar allows customers to search for books.
// Search value is managed with useState in the parent (Books page)
// and passed through props.
export default function SearchBar({ search, setSearch, category, setCategory }) {
  return (
    <div className="search-bar">
      <div className="search-field">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" />
        </svg>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search by title"
        />
      </div>
      <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
        <option value="">All Categories</option>
        <option value="Programming">Programming</option>
        <option value="Database">Database</option>
        <option value="Computer Science">Computer Science</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Self Help">Self Help</option>
      </select>
    </div>
  );
}
