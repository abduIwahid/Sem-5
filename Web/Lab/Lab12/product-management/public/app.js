let products = [];
let cart = JSON.parse(localStorage.getItem("lab12-cart") || "[]");
const $ = id => document.getElementById(id);
const money = n => "Rs " + Number(n).toLocaleString("en-PK");
const loggedIn = () => !!localStorage.getItem("lab12-token");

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

function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2200);
}

function status(p) {
  return p.stock === 0 ? ["Out of Stock", "out"] : p.stock <= 10 ? ["Low Stock", "low"] : ["In Stock", "ok"];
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

function visibleProducts() {
  const q = $("search").value.toLowerCase(), cat = $("categoryFilter").value, sort = $("sortBy").value;
  const rows = products.filter(p => (!cat || p.category === cat) &&
    [p.name, p.category, p.sku].join(" ").toLowerCase().includes(q));
  rows.sort((a, b) => sort === "price-low" ? a.price - b.price
    : sort === "price-high" ? b.price - a.price
    : sort === "stock-low" ? a.stock - b.stock
    : a.name.localeCompare(b.name));
  return rows;
}

function render() {
  const rows = visibleProducts();
  $("productGrid").innerHTML = rows.map(p => {
    const [s, c] = status(p);
    return `<article class="product-card">
      <div class="card-top"><div class="avatar">${(p.name || "?").trim().charAt(0).toUpperCase()}</div>
      <span class="badge ${c}">${s}</span></div>
      <h3>${p.name}</h3>
      <div class="card-meta">${p.category || "General"} · ${p.sku || ""}${p.description ? " · " + p.description : ""}</div>
      <div class="card-meta">${p.stock} in stock</div>
      <div class="card-foot"><span class="price">${money(p.price)}</span>
      <button class="btn accent" ${p.stock === 0 ? "disabled" : ""} onclick="addToCart(${p.id})">Add to Cart</button></div>
    </article>`;
  }).join("");
  $("emptyState").hidden = rows.length > 0;
  if (rows.length === 0 && products.length > 0) $("emptyState").textContent = "No products match your search.";
  else if (rows.length === 0 && $("emptyState").textContent.startsWith("No products match")) $("emptyState").textContent = "No products yet.";

  $("statTotal").textContent = products.length;
  $("statStock").textContent = products.reduce((s, p) => s + p.stock, 0);
  $("statCats").textContent = new Set(products.map(p => p.category)).size;

  const current = $("categoryFilter").value;
  $("categoryFilter").innerHTML = '<option value="">All Categories</option>' +
    [...new Set(products.map(p => p.category))].filter(Boolean).sort()
      .map(c => `<option ${c === current ? "selected" : ""}>${c}</option>`).join("");

  // Admin table
  $("productRows").innerHTML = products.map(p => {
    const [s, c] = status(p);
    return `<tr><td><div class="product-name">${p.name}</div><div class="muted">${p.sku || ""}</div></td>
      <td>${p.category || ""}</td><td>${money(p.price)}</td><td>${p.stock}</td>
      <td><span class="badge ${c}">${s}</span></td>
      <td><div class="actions"><button class="btn small" onclick="editProduct(${p.id})">Edit</button>
      <button class="btn small danger" onclick="deleteProduct(${p.id})">Delete</button></div></td></tr>`;
  }).join("");

  renderCart();
}

/* ---------- Cart ---------- */
function saveCart() { localStorage.setItem("lab12-cart", JSON.stringify(cart)); }

window.addToCart = id => {
  const p = products.find(x => x.id === id);
  if (!p || p.stock === 0) return;
  const line = cart.find(x => x.id === id);
  if (line) {
    if (line.qty >= p.stock) { toast("No more stock available"); return; }
    line.qty++;
  } else {
    cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
  }
  saveCart(); renderCart();
  toast(p.name + " added to cart");
};

window.changeQty = (id, delta) => {
  const line = cart.find(x => x.id === id);
  const p = products.find(x => x.id === id);
  if (!line) return;
  line.qty += delta;
  if (p && line.qty > p.stock) { line.qty = p.stock; toast("No more stock available"); }
  if (line.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart(); renderCart();
};

function cartTotal() { return cart.reduce((s, x) => s + x.price * x.qty, 0); }
function cartQty() { return cart.reduce((s, x) => s + x.qty, 0); }

function renderCart() {
  $("cartCount").textContent = cartQty();
  $("statCart").textContent = cartQty();
  $("cartEmpty").hidden = cart.length > 0;
  $("cartFoot").hidden = cart.length === 0;
  $("cartItems").innerHTML = cart.map(x => `<div class="cart-item">
    <div class="avatar">${x.name.trim().charAt(0).toUpperCase()}</div>
    <div class="cart-item-info"><strong>${x.name}</strong>
    <span class="muted">${money(x.price)} each</span></div>
    <div class="qty"><button onclick="changeQty(${x.id},-1)" aria-label="Decrease">−</button>
    <strong>${x.qty}</strong>
    <button onclick="changeQty(${x.id},1)" aria-label="Increase">+</button></div>
    <strong>${money(x.price * x.qty)}</strong>
  </div>`).join("");
  $("cartTotal").textContent = money(cartTotal());
}

function openCart() { $("cartDrawer").classList.add("open"); $("drawerBackdrop").hidden = false; }
function closeCart() { $("cartDrawer").classList.remove("open"); $("drawerBackdrop").hidden = true; }
$("cartBtn").onclick = openCart;
$("heroCartBtn").onclick = openCart;
$("closeCart").onclick = closeCart;
$("drawerBackdrop").onclick = closeCart;
$("continueBtn").onclick = () => { closeCart(); document.getElementById("products").scrollIntoView({ behavior: "smooth" }); };

/* ---------- Checkout ---------- */
$("checkoutBtn").onclick = () => {
  if (cart.length === 0) return;
  $("checkoutSummary").innerHTML =
    cart.map(x => `<div class="row"><span>${x.name} × ${x.qty}</span><span>${money(x.price * x.qty)}</span></div>`).join("") +
    `<div class="row grand"><span>Total</span><span>${money(cartTotal())}</span></div>`;
  closeCart();
  $("checkoutDialog").showModal();
};
$("closeCheckout").onclick = () => $("checkoutDialog").close();

$("checkoutForm").onsubmit = e => {
  e.preventDefault();
  const orderNo = "ORD-" + Date.now().toString().slice(-6);
  const total = money(cartTotal());
  const name = $("buyerName").value.trim();
  cart = []; saveCart(); renderCart();
  $("checkoutDialog").close();
  $("successText").textContent = `Thank you, ${name}. Your order ${orderNo} (${total}) has been placed and will be delivered to your address.`;
  $("successDialog").showModal();
};
$("successClose").onclick = () => {
  $("successDialog").close();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
};

/* ---------- Admin ---------- */
function updateAuthUI() {
  const on = loggedIn();
  $("loginBtn").textContent = on ? "Logout" : "Login";
  $("openAdd").hidden = !on;
  $("manage").hidden = !on;
  $("manageLink").hidden = !on;
}

$("loginBtn").onclick = async () => {
  if (loggedIn()) {
    localStorage.removeItem("lab12-token");
    updateAuthUI(); render();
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
    updateAuthUI(); render();
    toast("Login successful — admin tools unlocked");
  } catch (error) { alert(error.message); }
};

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
    cart = cart.filter(x => x.id !== id); saveCart();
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
    name: $("name").value.trim(), sku: $("sku").value.trim(),
    category: $("category").value.trim(), price: +$("price").value,
    stock: +$("stock").value, description: $("description").value.trim()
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
updateAuthUI();
loadProducts();
