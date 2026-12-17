let products = [];
let cart = JSON.parse(localStorage.getItem("lab12-cart") || "[]");
const $ = id => document.getElementById(id);
const money = n => "Rs " + Number(n).toLocaleString("en-PK");
const loggedIn = () => !!localStorage.getItem("lab12-token");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* Deterministic demo rating/discount per product (no such columns in DB) */
const hash = id => { let h = Number(id) * 2654435761 % 1000; return h / 1000; };
const ratingOf = p => Math.round((3.8 + hash(p.id) * 1.2) * 10) / 10;
const reviewsOf = p => 12 + Math.floor(hash(p.id + 7) * 480);
const discountOf = p => 10 + Math.floor(hash(p.id + 13) * 51); // 10–60%
const oldPriceOf = p => Math.round(p.price / (1 - discountOf(p) / 100));
const stars = r => "★★★★★".slice(0, Math.round(r)) + "☆☆☆☆☆".slice(0, 5 - Math.round(r));

const CAT_STYLE = {
  "Electronics": "linear-gradient(135deg,#1e3a8a,#3b82f6)",
  "Accessories": "linear-gradient(135deg,#7c2d12,#f85606)",
  "Stationery": "linear-gradient(135deg,#365314,#84cc16)",
  "Clothing": "linear-gradient(135deg,#831843,#ec4899)",
  "Home & Kitchen": "linear-gradient(135deg,#134e4a,#14b8a6)",
  "Sports": "linear-gradient(135deg,#713f12,#eab308)"
};
const artStyle = p => `background:${CAT_STYLE[p.category] || "linear-gradient(135deg,#232f3e,#f85606)"}`;
const initial = p => esc((p.name || "?").trim().charAt(0).toUpperCase());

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
  return p.stock === 0 ? ["Out of Stock", "out"] : p.stock <= 10 ? ["Only " + p.stock + " left", "low"] : ["In Stock", "ok"];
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
  const max = Math.max(1000, ...products.map(p => p.price));
  $("priceRange").max = max;
  if (+$("priceRange").value >= 250000 || +$("priceRange").value > max) $("priceRange").value = max;
  render();
}

function visibleProducts() {
  const q = $("search").value.toLowerCase(), cat = $("categoryFilter").value, sort = $("sortBy").value;
  const maxPrice = +$("priceRange").value;
  const minRating = +document.querySelector('input[name="rating"]:checked').value;
  const rows = products.filter(p =>
    (!cat || p.category === cat) &&
    p.price <= maxPrice &&
    ratingOf(p) >= minRating &&
    (!$("stockOnly").checked || p.stock > 0) &&
    [p.name, p.category, p.sku, p.description].join(" ").toLowerCase().includes(q));
  rows.sort((a, b) => sort === "price-low" ? a.price - b.price
    : sort === "price-high" ? b.price - a.price
    : sort === "rating" ? ratingOf(b) - ratingOf(a)
    : sort === "discount" ? discountOf(b) - discountOf(a)
    : sort === "name" ? a.name.localeCompare(b.name)
    : discountOf(b) - discountOf(a));
  return rows;
}

function cardHTML(p, flash = false) {
  const [s, c] = status(p), d = discountOf(p), r = ratingOf(p);
  const sold = Math.min(95, 25 + Math.floor(hash(p.id + 21) * 70));
  return `<article class="product-card" onclick="openDetail(${p.id})">
    <div class="p-art" style="${artStyle(p)}">
      <span class="discount-badge">-${d}%</span>
      <span class="stock-badge ${c}">${s}</span>
      <span class="initial">${initial(p)}</span>
      <span class="cat-label">${esc(p.category || "General")}</span>
    </div>
    <h3>${esc(p.name)}</h3>
    <div class="rating">${stars(r)} <span>${r.toFixed(1)} (${reviewsOf(p)})</span></div>
    <div class="price-row"><span class="price"><small>Rs</small> ${Number(p.price).toLocaleString("en-PK")}</span>
      <span class="old-price">${money(oldPriceOf(p))}</span></div>
    ${flash ? `<div class="sold-bar"><i style="width:${sold}%"></i><span>${sold}% SOLD</span></div>`
            : `<div class="delivery"><strong>FREE delivery</strong> ${p.price >= 2000 ? "" : "on Rs 2,000+"} · COD available</div>`}
    <div class="card-actions">
      <button class="btn cart-add" ${p.stock === 0 ? "disabled" : ""} onclick="event.stopPropagation();addToCart(${p.id})">${p.stock === 0 ? "Out of Stock" : "Add to Cart"}</button>
      <button class="btn buy" ${p.stock === 0 ? "disabled" : ""} onclick="event.stopPropagation();buyNow(${p.id})">Buy Now</button>
    </div>
  </article>`;
}

function render() {
  const rows = visibleProducts();
  $("productGrid").innerHTML = rows.map(p => cardHTML(p)).join("");
  $("emptyState").hidden = rows.length > 0;
  if (rows.length === 0 && products.length > 0) $("emptyState").textContent = "No products match your search or filters.";
  $("resultCount").textContent = rows.length + " of " + products.length + " products";
  $("priceVal").textContent = money($("priceRange").value);

  // Flash sale: highest discounts, in stock
  $("flashRow").innerHTML = [...products].filter(p => p.stock > 0)
    .sort((a, b) => discountOf(b) - discountOf(a)).slice(0, 10)
    .map(p => cardHTML(p, true)).join("") || '<p class="empty">No deals right now.</p>';

  $("statTotal").textContent = products.length;
  $("statStock").textContent = products.reduce((s, p) => s + p.stock, 0);
  $("statCats").textContent = new Set(products.map(p => p.category)).size;

  const cats = [...new Set(products.map(p => p.category))].filter(Boolean).sort();
  const current = $("categoryFilter").value;
  $("categoryFilter").innerHTML = '<option value="">All</option>' +
    cats.map(c => `<option ${c === current ? "selected" : ""}>${esc(c)}</option>`).join("");
  $("catNav").innerHTML = cats.map(c =>
    `<button class="${c === current ? "active" : ""}" onclick="setCategory('${esc(c).replace(/'/g, "\\'")}')">${esc(c)}</button>`).join("");
  $("catList").innerHTML =
    `<button class="${!current ? "active" : ""}" onclick="setCategory('')">All Categories <span>${products.length}</span></button>` +
    cats.map(c => `<button class="${c === current ? "active" : ""}" onclick="setCategory('${esc(c).replace(/'/g, "\\'")}')">${esc(c)} <span>${products.filter(p => p.category === c).length}</span></button>`).join("");
  $("catTiles").innerHTML = cats.map(c => {
    const n = products.filter(p => p.category === c).length;
    return `<button class="tile" onclick="setCategory('${esc(c).replace(/'/g, "\\'")}');document.getElementById('products').scrollIntoView({behavior:'smooth'})">
      <span class="tile-art" style="background:${CAT_STYLE[c] || "linear-gradient(135deg,#232f3e,#f85606)"}">${esc(c.charAt(0))}</span>
      <strong>${esc(c)}</strong><span>${n} products · Shop now</span></button>`;
  }).join("");

  // Admin table
  $("productRows").innerHTML = products.map(p => {
    const [s, c] = status(p);
    return `<tr><td><div class="product-name">${esc(p.name)}</div><div class="muted">${esc(p.sku || "")}</div></td>
      <td>${esc(p.category || "")}</td><td>${money(p.price)}</td><td>${p.stock}</td>
      <td><span class="badge ${c}">${s}</span></td>
      <td><div class="actions"><button class="btn small" onclick="editProduct(${p.id})">Edit</button>
      <button class="btn small danger" onclick="deleteProduct(${p.id})">Delete</button></div></td></tr>`;
  }).join("");

  renderCart();
}

window.setCategory = c => { $("categoryFilter").value = c; render(); };
$("catAll").onclick = () => { setCategory(""); $("products").scrollIntoView({ behavior: "smooth" }); };
$("searchBtn").onclick = () => $("products").scrollIntoView({ behavior: "smooth" });
$("clearFilters").onclick = () => {
  $("search").value = ""; setCategory("");
  $("priceRange").value = $("priceRange").max;
  document.querySelector('input[name="rating"][value="0"]').checked = true;
  $("stockOnly").checked = false; $("sortBy").value = "featured"; render();
};

/* ---------- Product detail ---------- */
window.openDetail = id => {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const [s, c] = status(p), d = discountOf(p), r = ratingOf(p);
  $("detailBody").innerHTML = `
    <button class="icon-btn detail-close" onclick="document.getElementById('detailDialog').close()" aria-label="Close">×</button>
    <div class="detail">
      <div class="detail-art" style="${artStyle(p)}">
        <span class="discount-badge">-${d}%</span><span class="initial">${initial(p)}</span>
      </div>
      <div class="detail-info">
        <div class="muted">${esc(p.category || "General")} · SKU ${esc(p.sku || "-")}</div>
        <h2>${esc(p.name)}</h2>
        <div class="rating">${stars(r)} <span>${r.toFixed(1)} · ${reviewsOf(p)} ratings</span></div>
        <p class="detail-meta">${esc(p.description || "Quality product from ProductStore, checked before dispatch.")}</p>
        <div class="detail-buy">
          <div class="price-row"><span class="price"><small>Rs</small> ${Number(p.price).toLocaleString("en-PK")}</span>
            <span class="old-price">${money(oldPriceOf(p))}</span><span class="badge out">-${d}%</span></div>
          <div class="delivery"><strong>FREE delivery</strong> on orders over Rs 2,000 · Cash on Delivery available</div>
          <div><span class="badge ${c}">${s}</span> <span class="muted">${p.stock} units available</span></div>
          <button class="btn cart-add full" ${p.stock === 0 ? "disabled" : ""} onclick="addToCart(${p.id})">Add to Cart</button>
          <button class="btn buy full" ${p.stock === 0 ? "disabled" : ""} onclick="buyNow(${p.id})">Buy Now</button>
        </div>
      </div>
    </div>`;
  $("detailDialog").showModal();
};
$("detailDialog").addEventListener("click", e => { if (e.target === $("detailDialog")) $("detailDialog").close(); });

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
    cart.push({ id: p.id, name: p.name, price: p.price, category: p.category, qty: 1 });
  }
  saveCart(); renderCart();
  toast(p.name + " added to cart");
};
window.buyNow = id => { addToCart(id); if ($("detailDialog").open) $("detailDialog").close(); openCart(); };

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
const deliveryFee = () => cartTotal() === 0 || cartTotal() >= 2000 ? 0 : 250;

function renderCart() {
  $("cartCount").textContent = cartQty();
  $("statCart").textContent = cartQty();
  $("cartEmpty").hidden = cart.length > 0;
  $("cartFoot").hidden = cart.length === 0;
  $("cartItems").innerHTML = cart.map(x => `<div class="cart-item">
    <div class="cart-thumb" style="background:${CAT_STYLE[x.category] || "linear-gradient(135deg,#232f3e,#f85606)"}">${esc(x.name.trim().charAt(0).toUpperCase())}</div>
    <div class="cart-item-info"><strong>${esc(x.name)}</strong>
    <span class="muted">${money(x.price)} each</span><br>
    <span class="qty"><button onclick="changeQty(${x.id},-1)" aria-label="Decrease">−</button>
    <strong>${x.qty}</strong>
    <button onclick="changeQty(${x.id},1)" aria-label="Increase">+</button></span></div>
    <strong>${money(x.price * x.qty)}</strong>
  </div>`).join("");
  $("cartSubtotal").textContent = money(cartTotal());
  $("cartDelivery").textContent = deliveryFee() === 0 ? "FREE" : money(deliveryFee());
  $("cartTotal").textContent = money(cartTotal() + deliveryFee());
}

function openCart() { $("cartDrawer").classList.add("open"); $("drawerBackdrop").hidden = false; }
function closeCart() { $("cartDrawer").classList.remove("open"); $("drawerBackdrop").hidden = true; }
$("cartBtn").onclick = openCart;
$("heroCartBtn").onclick = openCart;
$("closeCart").onclick = closeCart;
$("drawerBackdrop").onclick = closeCart;
$("continueBtn").onclick = () => { closeCart(); $("products").scrollIntoView({ behavior: "smooth" }); };

/* ---------- Checkout ---------- */
$("checkoutBtn").onclick = () => {
  if (cart.length === 0) return;
  $("checkoutSummary").innerHTML =
    cart.map(x => `<div class="row"><span>${esc(x.name)} × ${x.qty}</span><span>${money(x.price * x.qty)}</span></div>`).join("") +
    `<div class="row"><span>Delivery</span><span>${deliveryFee() === 0 ? "FREE" : money(deliveryFee())}</span></div>` +
    `<div class="row grand"><span>Total</span><span>${money(cartTotal() + deliveryFee())}</span></div>`;
  closeCart();
  $("checkoutDialog").showModal();
};
$("closeCheckout").onclick = () => $("checkoutDialog").close();

$("checkoutForm").onsubmit = e => {
  e.preventDefault();
  const orderNo = "ORD-" + Date.now().toString().slice(-6);
  const total = money(cartTotal() + deliveryFee());
  const name = $("buyerName").value.trim();
  cart = []; saveCart(); renderCart();
  $("checkoutDialog").close();
  $("successText").textContent = `Thank you, ${name}. Your order ${orderNo} (${total}) has been placed and will be delivered to your address.`;
  $("successDialog").showModal();
};
$("successClose").onclick = () => {
  $("successDialog").close();
  $("products").scrollIntoView({ behavior: "smooth" });
};

/* ---------- Admin ---------- */
function updateAuthUI() {
  const on = loggedIn();
  $("loginBtn").innerHTML = on
    ? "<small>Hello, Admin</small><strong>Logout</strong>"
    : "<small>Hello, sign in</small><strong>Account</strong>";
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

/* ---------- Banner carousel + flash countdown ---------- */
const slides = [...document.querySelectorAll(".banner-slide")];
let slideIdx = 0, slideTimer;
function showSlide(i) {
  slideIdx = (i + slides.length) % slides.length;
  slides.forEach((s, j) => s.classList.toggle("active", j === slideIdx));
  [...$("bannerDots").children].forEach((d, j) => d.classList.toggle("active", j === slideIdx));
}
$("bannerDots").innerHTML = slides.map((_, i) => `<button aria-label="Banner ${i + 1}" onclick="showSlide(${i});restartBanner()"></button>`).join("");
window.showSlide = showSlide;
window.restartBanner = () => { clearInterval(slideTimer); slideTimer = setInterval(() => showSlide(slideIdx + 1), 5000); };
showSlide(0); restartBanner();

setInterval(() => {
  const end = new Date(); end.setHours(23, 59, 59, 999);
  let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
  const pad = n => String(n).padStart(2, "0");
  $("flashTimer").textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
}, 1000);

["search", "categoryFilter", "sortBy", "priceRange", "stockOnly"].forEach(id => $(id).addEventListener("input", render));
document.querySelectorAll('input[name="rating"]').forEach(r => r.addEventListener("change", render));
updateAuthUI();
loadProducts();
