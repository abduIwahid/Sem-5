import { Routes, Route, Link, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import AddProduct from './pages/AddProduct';
import NotFound from './pages/NotFound';

// Shared layout (header nav + footer) around the routed pages.
// Note: /products/new is declared before /products/:id so "new" is not
// treated as a product id.
function App() {
  return (
    <>
      <header className="site-header">
        <h1>CUI Web Technologies</h1>
        <p className="subtitle">Lab 14 - Hooks, Routing and REST API Integration</p>
        <nav className="main-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/products/new">Add Product</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/new" element={<AddProduct />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        &copy; 2026 Department of Computer Science, COMSATS University Islamabad, Attock Campus
      </footer>
    </>
  );
}

export default App;
