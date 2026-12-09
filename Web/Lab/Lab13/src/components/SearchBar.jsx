// Lab Task 1: controlled input. The value and onChange come from the parent,
// so typing immediately filters the student list.
function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="student-search">Search students</label>
      <input
        id="student-search"
        type="text"
        value={query}
        onChange={e => onQueryChange(e.target.value)}
        placeholder="Type a name to filter..."
      />
    </div>
  );
}

export default SearchBar;
