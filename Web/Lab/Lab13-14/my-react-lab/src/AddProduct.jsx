import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", price: "", category: "", stock: ""
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      const response = await fetch(
        "http://localhost:3000/api/products",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            price: Number(form.price),
            category: form.category,
            stock: Number(form.stock)
          })
        }
      );
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Could not add product");
      }
      navigate("/products");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Product Name:</label>
        <input id="name" name="name" value={form.name}
          onChange={handleChange} required />

        <label htmlFor="price">Price:</label>
        <input id="price" name="price" type="number" min="0"
          step="0.01" value={form.price}
          onChange={handleChange} required />

        <label htmlFor="category">Category:</label>
        <input id="category" name="category" value={form.category}
          onChange={handleChange} required />

        <label htmlFor="stock">Stock:</label>
        <input id="stock" name="stock" type="number" min="0"
          step="1" value={form.stock}
          onChange={handleChange} required />

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Add Product"}
        </button>
      </form>
      {error && <p>Error: {error}</p>}
    </div>
  );
}

export default AddProduct;
