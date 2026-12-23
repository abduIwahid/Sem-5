import { Link } from "react-router-dom";

// Lab 14: catch-all route (*)
function NotFound() {
  return (
    <main className="page">
      <section className="empty-state">
        <p className="not-found-code">404</p>
        <h1>Page Not Found</h1>
        <p>Jo page aap dhoond rahe hain woh exist nahi karta.</p>
        <Link className="btn" to="/">Go to Home</Link>
      </section>
    </main>
  );
}

export default NotFound;
