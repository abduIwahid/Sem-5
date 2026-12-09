// Small fetch helpers for the products REST API.
// Requests go to the relative /api path; Vite proxies them to the local
// Express server on port 3000 (see vite.config.js and server.js).
const API_BASE = '/api/products';

async function handleResponse(res) {
  const json = await res.json().catch(() => null);
  if (!res.ok || !json || !json.success) {
    throw new Error((json && json.error) || `HTTP ${res.status}`);
  }
  return json.data;
}

export async function fetchProducts() {
  const res = await fetch(API_BASE);
  return handleResponse(res);
}

export async function fetchProduct(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  return handleResponse(res);
}

export async function createProduct({ name, price }) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price })
  });
  return handleResponse(res);
}

export async function updateProduct(id, { name, price }) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price })
  });
  return handleResponse(res);
}

export async function deleteProduct(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  return handleResponse(res);
}
