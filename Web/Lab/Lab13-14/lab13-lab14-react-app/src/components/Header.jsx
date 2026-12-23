import Navbar from "./Navbar.jsx";

// Lab 13: Header component (reused on every page through App.jsx)
function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">🎓</span>
        <div>
          <p className="brand-title">Student Portal</p>
          <p className="brand-subtitle">Web Lab 13 + Lab 14 — React App</p>
        </div>
      </div>
      <Navbar />
    </header>
  );
}

export default Header;
