// Q5: SearchBar allows customers to search for books.
export default function SearchBar({ search, setSearch, category, setCategory, sort, setSort }) {
  const field = 'border border-[#cbb99f] bg-[#fffdf6] px-3 py-2.5 text-sm';
  return (
    <div className="flex flex-col gap-3 border-y-2 border-ink/70 py-4 sm:flex-row">
      <input type="text" placeholder="Search the shelves by title..."
        value={search} onChange={(e) => setSearch(e.target.value)}
        aria-label="Search by title" className={`${field} flex-1`} />
      <select value={category} onChange={(e) => setCategory(e.target.value)}
        aria-label="Filter by category" className={field}>
        <option value="">All Categories</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Programming">Programming</option>
        <option value="Database">Database</option>
        <option value="Computer Science">Computer Science</option>
        <option value="Self Help">Self Help</option>
      </select>
      {setSort && (
        <select value={sort} onChange={(e) => setSort(e.target.value)}
          aria-label="Sort books" className={field}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="title">Title A–Z</option>
        </select>
      )}
    </div>
  );
}
