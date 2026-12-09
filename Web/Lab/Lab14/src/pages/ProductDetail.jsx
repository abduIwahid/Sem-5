import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Status from '../components/Status';
import { fetchProduct, updateProduct, deleteProduct } from '../api';

// Activity 2: read the :id route parameter and fetch that one product.
// Lab Task 1: Edit loads the product into a controlled form and PUTs the
// changes; Delete calls the DELETE endpoint and returns to the list.
function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | error | ready
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [actionError, setActionError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setStatus('loading');
      try {
        const data = await fetchProduct(id);
        if (!cancelled) {
          setProduct(data);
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
  }, [id]);

  function startEdit() {
    setName(product.name);
    setPrice(String(product.price));
    setActionError('');
    setEditing(true);
  }

  async function handleSave(event) {
    event.preventDefault();
    setActionError('');
    setBusy(true);
    try {
      const updated = await updateProduct(id, { name: name.trim(), price: Number(price) });
      setProduct(updated);
      setEditing(false);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setActionError('');
    setBusy(true);
    try {
      await deleteProduct(id);
      navigate('/products');
    } catch (err) {
      setActionError(err.message);
      setBusy(false);
    }
  }

  if (status === 'loading') return <Status state="loading" message="Loading product..." />;
  if (status === 'error') {
    return (
      <div>
        <Status state="error" message="Product not found." />
        <p>
          <Link to="/products">Back to list</Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2>{product.name}</h2>
      <p className="price-line">PKR {product.price}</p>

      {actionError && <Status state="error" message={actionError} />}
      {busy && <Status state="loading" message="Working..." />}

      {editing ? (
        <form className="product-form" onSubmit={handleSave}>
          <label>
            Name
            <input value={name} onChange={e => setName(e.target.value)} required />
          </label>
          <label>
            Price (PKR)
            <input
              value={price}
              onChange={e => setPrice(e.target.value)}
              type="number"
              min="0"
              required
            />
          </label>
          <div className="button-row">
            <button type="submit" disabled={busy}>
              Save Changes
            </button>
            <button type="button" onClick={() => setEditing(false)} disabled={busy}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="button-row">
          <button type="button" onClick={startEdit} disabled={busy}>
            Edit
          </button>
          <button type="button" className="danger" onClick={handleDelete} disabled={busy}>
            Delete
          </button>
        </div>
      )}

      <p>
        <Link to="/products">Back to list</Link>
      </p>
    </div>
  );
}

export default ProductDetail;
