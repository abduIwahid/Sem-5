// Lab 13: reusable controlled SearchBar.
// The parent owns the value (useState) and passes value + onChange as props.
function SearchBar({ id, label, value, onChange, placeholder }) {
  return (
    <div className="search-bar">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export default SearchBar;
