let products = [];
const $ = id => document.getElementById(id);
const money = n => "Rs " + Number(n).toLocaleString("en-PK");

async function api(path, options = {}) {
  const token = localStorage.getItem("lab12-token");
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

async function loadProducts() {
  $("emptyState").hidden = false;
  $("emptyState").textContent = "Loading products...";
  try {
    const data = await api("/api/products");
    products = data.products.map(p => ({ ...p, price: Number(p.price), stock: Number(p.stock) }));
  } catch (error) {
    products = [];
    $("emptyState").textContent = "Could not load products. Check that the server and database are running, then refresh.";
    toast("Could not load products. Is the database running?");
    console.error(error);
  }
  render();
}

function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2200);
}

function status(p) {
  return p.stock === 0 ? ["Out of Stock", "out"] : p.stock <= 10 ? ["Low Stock", "low"] : ["In Stock", "ok"];
}

function render() {
  const q = $("search").value.toLowerCase(), cat = $("categoryFilter").value, sort = $("sortBy").value;
  let rows = products.filter(p => (!cat || p.category === cat) && [p.name, p.category, p.sku].join(" ").toLowerCase().includes(q));
  rows.sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : sort === "stock-low" ? a.stock - b.stock : a.name.localeCompare(b.name));
  $("productRows").innerHTML = rows.map(p => {
    const [s, c] = status(p);
    return `<tr><td><div class="product-cell"><div class="avatar">${(p.name || "?").trim().charAt(0).toUpperCase()}</div><div><div class="product-name">${p.name}</div><div class="muted">${p.sku || ""} · ${p.description || ""}</div></div></div></td><td>${p.category}</td><td>${money(p.price)}</td><td>${p.stock}</td><td><span class="badge ${c}">${s}</span></td><td>${localStorage.getItem("lab12-token") ? `<div class="actions"><button class="btn small" onclick="editProduct(${p.id})">Edit</button><button class="btn small danger" onclick="deleteProduct(${p.id})">Delete</button></div>` : '<span class="muted">Login to manage</span>'}</td></tr>`;
  }).join("");
  $("emptyState").hidden = rows.length > 0;
  if (rows.length === 0 && products.length > 0) $("emptyState").textContent = "No products match your search.";
  else if (rows.length === 0) $("emptyState").textContent = "No products yet. Click Add Product to create one.";
  $("statTotal").textContent = products.length;
  $("statStock").textContent = products.reduce((s, p) => s + p.stock, 0);
  $("statValue").textContent = money(products.reduce((s, p) => s + p.price * p.stock, 0));
  $("statLow").textContent = products.filter(p => p.stock <= 10).length;
  const current = $("categoryFilter").value;
  $("categoryFilter").innerHTML = '<option value="">All Categories</option>' +
    [...new Set(products.map(p => p.category))].sort().map(c => `<option ${c === current ? "selected" : ""}>${c}</option>`).join("");
}

function openDialog(p) {
  $("productForm").reset();
  $("dialogTitle").textContent = p ? "Edit Product" : "Add Product";
  $("productId").value = p?.id || "";
  if (p) for (const k of ["name", "sku", "category", "price", "stock", "description"]) $(k).value = p[k] ?? "";
  $("productDialog").showModal();
}

window.editProduct = id => openDialog(products.find(p => p.id === id));

window.deleteProduct = async id => {
  const p = products.find(x => x.id === id);
  if (!confirm(`Delete ${p.name}?`)) return;
  try {
    await api(`/api/products/${id}`, { method: "DELETE" });
    toast("Product deleted");
    loadProducts();
  } catch (error) { alert(error.message); }
};

$("openAdd").onclick = () => openDialog();
$("closeDialog").onclick = $("cancelDialog").onclick = () => $("productDialog").close();

$("productForm").onsubmit = async e => {
  e.preventDefault();
  const id = $("productId").value;
  const data = {
    name: $("name").value.trim(),
    sku: $("sku").value.trim(),
    category: $("category").value.trim(),
    price: +$("price").value,
    stock: +$("stock").value,
    description: $("description").value.trim()
  };
  try {
    if (id) await api(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(data) });
    else await api("/api/products", { method: "POST", body: JSON.stringify(data) });
    $("productDialog").close();
    toast(id ? "Product updated" : "Product added");
    loadProducts();
  } catch (error) { alert(error.message); }
};

["search", "categoryFilter", "sortBy"].forEach(id => $(id).addEventListener("input", render));
loadProducts();

function updateLoginBtn() {
  const loggedIn = !!localStorage.getItem("lab12-token");
  $("loginBtn").textContent = loggedIn ? "Logout" : "Login";
  $("openAdd").style.display = loggedIn ? "" : "none";
  render();
}
$("loginBtn").onclick = async () => {
  if (localStorage.getItem("lab12-token")) {
    localStorage.removeItem("lab12-token");
    updateLoginBtn();
    toast("Logged out");
    return;
  }
  const username = prompt("Username (default: admin)");
  if (!username) return;
  const password = prompt("Password (default: admin123)");
  if (!password) return;
  try {
    const data = await api("/api/login", { method: "POST", body: JSON.stringify({ username, password }) });
    localStorage.setItem("lab12-token", data.token);
    updateLoginBtn();
    toast("Login successful");
  } catch (error) { alert(error.message); }
};
updateLoginBtn();
