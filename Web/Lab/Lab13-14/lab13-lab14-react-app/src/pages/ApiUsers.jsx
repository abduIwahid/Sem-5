import { useEffect, useMemo, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";

// Lab 14: fetch API data with useEffect; loading / error / data states.
function ApiUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadUsers() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        setUsers(await response.json());
      } catch (err) {
        if (err.name !== "AbortError")
          setError("Users load nahi ho sakay. Internet check kar ke dobara try karein.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadUsers();
    return () => controller.abort();
  }, [reloadKey]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.name, u.email, u.company?.name || ""].some((v) => v.toLowerCase().includes(q))
    );
  }, [users, search]);

  return (
    <main className="page">
      <h1>API Users</h1>
      <p>Data source: JSONPlaceholder (<code>jsonplaceholder.typicode.com/users</code>)</p>
      <SearchBar
        id="api-user-search"
        label="Search API users"
        value={search}
        onChange={setSearch}
        placeholder="Search by name, email or company..."
      />

      {loading && <p className="empty-state" role="status">Loading users...</p>}

      {!loading && error && (
        <div className="alert alert-error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn" onClick={() => setReloadKey((k) => k + 1)}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="empty-state" role="status">
          <h3>No user found</h3>
          <p>Search change kar ke dobara try karein.</p>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <>
          <p>Showing <strong>{filtered.length}</strong> of <strong>{users.length}</strong> users</p>
          <div className="student-grid">
            {filtered.map((user) => (
              <article className="student-card" key={user.id}>
                <h3>{user.name}</h3>
                <dl className="student-details">
                  <div><dt>Email</dt><dd>{user.email}</dd></div>
                  <div><dt>Phone</dt><dd>{user.phone}</dd></div>
                  <div><dt>Company</dt><dd>{user.company?.name}</dd></div>
                  <div><dt>City</dt><dd>{user.address?.city}</dd></div>
                  <div><dt>Website</dt><dd>{user.website}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default ApiUsers;
