import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Status from '../components/Status';
import { createProduct } from '../api';

// Activity 3: POST the new product, then navigate back to the list.
// Lab Task 3: feedback (saving / error) goes through the <Status /> component.
function AddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await createProduct({ name: name.trim(), price: Number(price) });
      navigate('/products');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div>
      <h2>Add Product</h2>
      {saving && <Status state="loading" message="Saving product..." />}
      {error && <Status state="error" message={error} />}
      <form className="product-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Name"
            required
          />
        </label>
        <label>
          Price (PKR)
          <input
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="Price"
            type="number"
            min="0"
            required
          />
        </label>
        <div className="button-row">
          <button type="submit" disabled={saving}>
            Add Product
          </button>
          <Link to="/products">Cancel</Link>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
