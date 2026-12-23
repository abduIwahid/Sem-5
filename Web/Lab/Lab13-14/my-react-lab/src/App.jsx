import { Routes, Route, Link } from "react-router-dom";
import Products from "./Products";
import ProductDetails from "./ProductDetails";
import AddProduct from "./AddProduct";
import XSSDemo from './XSSDemo';

function Home() {
  return (
    <div>
      <h1>Welcome to Product Management System</h1>
      <p>Manage your products easily.</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>{" | "}
        <Link to="/products">Products</Link>{" | "}
        <Link to="/add-product">Add Product</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
      <XSSDemo />
    </div>
  );
}

export default App;
