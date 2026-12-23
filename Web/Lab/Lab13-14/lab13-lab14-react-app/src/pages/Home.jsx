import { Link } from "react-router-dom";
import Counter from "../components/Counter.jsx";

// Lab 13 JSX + Lab 14 Counter on the home page.
function Home({ totalStudents }) {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Web Technologies — Lab 13 + Lab 14</p>
        <h1>Welcome to the Student Portal</h1>
        <p>
          Yeh React app components, JSX, props, state, hooks, routing aur API
          fetching demonstrate karti hai.
        </p>
        <div className="button-row">
          <Link className="btn" to="/students">View Students</Link>
          <Link className="btn btn-secondary" to="/api-users">View API Users</Link>
        </div>
      </section>

      <section className="stats" aria-label="Portal summary">
        <div className="stat"><strong>{totalStudents}</strong><span>Total Students</span></div>
        <div className="stat"><strong>4</strong><span>Pages (Routes)</span></div>
        <div className="stat"><strong>10</strong><span>API Users</span></div>
      </section>

      <Counter />
    </main>
  );
}

export default Home;
