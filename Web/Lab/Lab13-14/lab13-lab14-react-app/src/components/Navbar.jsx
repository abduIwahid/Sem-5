import { NavLink } from "react-router-dom";

// Lab 14: Navbar with NavLink.
// NavLink knows which route is active, so we can style the active link.
function Navbar() {
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink to="/" end className={linkClass}>Home</NavLink>
      <NavLink to="/about" className={linkClass}>About</NavLink>
      <NavLink to="/students" className={linkClass}>Students</NavLink>
      <NavLink to="/api-users" className={linkClass}>API Users</NavLink>
    </nav>
  );
}

export default Navbar;
