// Q5: SearchBar allows customers to search for books.
// Search value is managed with useState in the parent (Books page)
// and passed through props.
export default function SearchBar({ search, setSearch, category, setCategory }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Programming">Programming</option>
        <option value="Database">Database</option>
        <option value="Computer Science">Computer Science</option>
        <option value="Self Help">Self Help</option>
      </select>
    </div>
  );
}
