import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Status from '../components/Status';
import { fetchProducts } from '../api';

// Activity 1: fetch products in useEffect with loading / error / success
// states. The plain status text is replaced by the reusable <Status />
// component (Lab Task 3).
function ProductList() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | error | ready

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await fetchProducts();
        if (!cancelled) {
          setProducts(data);
          setStatus('ready');
        }
      } catch (err) {
        if (!cancelled) setStatus('error');
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === 'loading') return <Status state="loading" message="Loading products..." />;
  if (status === 'error')
    return <Status state="error" message="Could not load products. Is the API server running?" />;

  return (
    <div>
      <div className="page-heading">
        <h2>Products</h2>
        <Link className="button-link" to="/products/new">
          Add Product
        </Link>
      </div>
      {products.length === 0 ? (
        <Status state="info" message="No products yet. Add the first one." />
      ) : (
        <ul className="product-list">
          {products.map(prod => (
            <li key={prod._id} className="product-row">
              <Link to={`/products/${prod._id}`}>{prod.name}</Link>
              <span>PKR {prod.price}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ProductList;
