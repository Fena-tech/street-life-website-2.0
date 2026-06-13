const STORAGE_KEYS = {
  products: 'streetlife-products',
  published: 'streetlife-published',
  cart: 'streetlife-cart',
  users: 'streetlife-users',
  orders: 'streetlife-orders',
  session: 'streetlife-session'
};

const defaultProducts = [
  { id: crypto.randomUUID(), name: 'Air Volt Runner', category: 'shoes', price: 148, stock: 12, active: true, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', description: 'Lightweight comfort designed for city movement.' },
  { id: crypto.randomUUID(), name: 'City Graph Tee', category: 't-shirts', price: 48, stock: 24, active: true, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80', description: 'Premium cotton with an elevated urban print.' },
  { id: crypto.randomUUID(), name: 'Night Shell Hoodie', category: 'hoodies', price: 98, stock: 8, active: true, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', description: 'Heavyweight fleece with a clean silhouette.' },
  { id: crypto.randomUUID(), name: 'Signal Street Jacket', category: 'streetwear', price: 118, stock: 5, active: false, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80', description: 'A sharp layer built for evening city style.' }
];

let products = loadData(STORAGE_KEYS.products, defaultProducts);
let publishedProducts = loadData(STORAGE_KEYS.published, products.filter(product => product.active));
let cart = loadData(STORAGE_KEYS.cart, []);
let users = loadData(STORAGE_KEYS.users, []);
let orders = loadData(STORAGE_KEYS.orders, []);
let session = loadData(STORAGE_KEYS.session, null);

function loadData(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function persistState() {
  saveData(STORAGE_KEYS.products, products);
  saveData(STORAGE_KEYS.published, publishedProducts);
  saveData(STORAGE_KEYS.cart, cart);
  saveData(STORAGE_KEYS.users, users);
  saveData(STORAGE_KEYS.orders, orders);
  saveData(STORAGE_KEYS.session, session);
}

function ensureDefaultUser() {
  if (!users.length) {
    users = [{ id: crypto.randomUUID(), name: 'Admin', email: 'admin@streetlife.com', password: 'admin123', role: 'admin' }];
    persistState();
  }
}

function render() {
  ensureDefaultUser();
  renderCatalog();
  renderCart();
  renderAuth();
  renderOrders();
  renderAdmin();
}

function renderCatalog() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const query = document.getElementById('searchInput')?.value?.toLowerCase() || '';
  const category = document.getElementById('categoryFilter')?.value || 'all';
  const visibleProducts = publishedProducts.filter(product => product.active && (category === 'all' || product.category === category) && `${product.name} ${product.description}`.toLowerCase().includes(query));
  grid.innerHTML = visibleProducts.length ? visibleProducts.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-body">
        <div class="product-top">
          <h3>${product.name}</h3>
          <span class="pill">${product.category}</span>
        </div>
        <p>${product.description}</p>
        <div class="product-meta">
          <strong>$${product.price}</strong>
          <span>Stock ${product.stock}</span>
        </div>
        <button class="btn btn-light" onclick="addToCart('${product.id}')">Add to cart</button>
      </div>
    </article>
  `).join('') : '<p class="empty-state">No active products match your search.</p>';
}

function addToCart(productId) {
  const product = publishedProducts.find(item => item.id === productId);
  if (!product || !product.active) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    if (existing.qty >= product.stock) return;
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  persistState();
  renderCart();
}

function updateCart(productId, delta) {
  const item = cart.find(entry => entry.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(entry => entry.id !== productId);
  persistState();
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (!cartItems) return;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-state">Your cart is empty.</p>';
    if (cartTotal) cartTotal.textContent = '$0';
    if (cartCount) cartCount.textContent = '0';
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  const subtotal = cart.reduce((sum, entry) => {
    const product = publishedProducts.find(item => item.id === entry.id) || products.find(item => item.id === entry.id);
    return sum + (product ? product.price * entry.qty : 0);
  }, 0);

  cartItems.innerHTML = cart.map(entry => {
    const product = publishedProducts.find(item => item.id === entry.id) || products.find(item => item.id === entry.id);
    if (!product) return '';
    return `
      <div class="cart-item">
        <div>
          <strong>${product.name}</strong>
          <p>${entry.qty} × $${product.price}</p>
        </div>
        <div class="qty-controls">
          <button onclick="updateCart('${product.id}', -1)">−</button>
          <span>${entry.qty}</span>
          <button onclick="updateCart('${product.id}', 1)">+</button>
        </div>
      </div>
    `;
  }).join('');

  if (cartCount) cartCount.textContent = cart.reduce((sum, entry) => sum + entry.qty, 0);
  if (cartTotal) cartTotal.textContent = `$${subtotal}`;
  if (checkoutBtn) checkoutBtn.disabled = false;
}

function renderAuth() {
  const panel = document.getElementById('authPanel');
  if (!panel) return;
  if (!session) {
    panel.innerHTML = '<p class="empty-state">Sign in to manage your account and orders.</p><button class="btn btn-light" id="signinBtn">Sign in / Register</button>';
    document.getElementById('signinBtn')?.addEventListener('click', openAuthModal);
    return;
  }

  const user = users.find(item => item.id === session.userId);
  panel.innerHTML = `<div class="auth-card"><strong>${user?.name || 'Customer'}</strong><p>${user?.email}</p><button class="btn btn-dark" id="logoutBtn">Logout</button></div>`;
  document.getElementById('logoutBtn')?.addEventListener('click', logout);
}

function renderOrders() {
  const panel = document.getElementById('ordersPanel');
  if (!panel) return;
  if (!session) {
    panel.innerHTML = '';
    return;
  }
  const userOrders = orders.filter(order => order.userId === session.userId);
  panel.innerHTML = `<h4>Order history</h4>${userOrders.length ? userOrders.map(order => `<div class="order-item"><strong>#${order.id.slice(0, 6)}</strong><p>${order.items.map(item => `${item.name} × ${item.qty}`).join(', ')}</p><span>$${order.total}</span></div>`).join('') : '<p class="empty-state">No orders yet.</p>'}`;
}

function renderAdmin() {
  const adminPanel = document.getElementById('adminPanel');
  if (!adminPanel) return;
  const user = users.find(item => item.id === session?.userId);
  if (!user || user.role !== 'admin') {
    adminPanel.innerHTML = '<p class="empty-state">Admin access required.</p>';
    return;
  }

  const rows = products.map(product => `
    <tr>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>
        <div class="stack-form">
          <input id="price-${product.id}" type="number" min="0" step="0.01" value="${product.price}" />
          <button class="btn btn-dark" onclick="updateProductPrice('${product.id}')">Save</button>
        </div>
      </td>
      <td>${product.stock}</td>
      <td><span class="pill ${product.active ? 'active' : 'inactive'}">${product.active ? 'Draft active' : 'Inactive'}</span></td>
      <td>
        <button class="btn btn-dark" onclick="toggleProduct('${product.id}')">${product.active ? 'Hide' : 'Show'}</button>
        <button class="btn btn-light" onclick="editProduct('${product.id}')">Edit</button>
        <button class="btn btn-dark" onclick="removeProduct('${product.id}')">Remove</button>
      </td>
    </tr>
  `).join('');

  const orderRows = orders.map(order => `
    <tr>
      <td>#${order.id.slice(0, 6)}</td>
      <td>${order.userId.slice(0, 6)}</td>
      <td>$${order.total}</td>
      <td>${order.status || 'Pending'}</td>
      <td><button class="btn btn-dark" onclick="changeOrderStatus('${order.id}')">Advance</button></td>
    </tr>
  `).join('');

  adminPanel.innerHTML = `
    <div class="admin-card">
      <div class="panel-heading">
        <h3>Admin dashboard</h3>
        <div class="nav-actions">
          <button class="btn btn-dark" onclick="publishChanges()">Publish changes</button>
          <button class="btn btn-light" onclick="openProductForm()">Add product</button>
        </div>
      </div>
      <p class="empty-state">Changes are staged in the admin panel and published only when you click Publish changes so visitors keep browsing without interruption.</p>
      <table class="admin-table">
        <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div id="productForm"></div>
      <h3>Order management</h3>
      <table class="admin-table">
        <thead><tr><th>Order</th><th>User</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>${orderRows}</tbody>
      </table>
    </div>
  `;
}

function openProductForm(product = null) {
  const formBox = document.getElementById('productForm');
  if (!formBox) return;
  const isEditing = Boolean(product);
  formBox.innerHTML = `
    <form id="productEditor" class="stack-form admin-form">
      <input name="name" value="${product?.name || ''}" placeholder="Product name" required />
      <input name="category" value="${product?.category || ''}" placeholder="Category" required />
      <input name="price" type="number" value="${product?.price || ''}" placeholder="Price" required />
      <input name="stock" type="number" value="${product?.stock || ''}" placeholder="Stock" required />
      <input name="image" value="${product?.image || ''}" placeholder="Image URL" required />
      <textarea name="description" placeholder="Description">${product?.description || ''}</textarea>
      <button class="btn btn-light" type="submit">${isEditing ? 'Save changes' : 'Create product'}</button>
    </form>
  `;
  document.getElementById('productEditor')?.addEventListener('submit', event => handleProductSubmit(event, product?.id));
}

function handleProductSubmit(event, id) {
  event.preventDefault();
  const form = event.target;
  const payload = {
    name: form.name.value.trim(),
    category: form.category.value.trim(),
    price: Number(form.price.value),
    stock: Number(form.stock.value),
    image: form.image.value.trim(),
    description: form.description.value.trim(),
    active: true
  };
  if (!payload.name || !payload.category || !payload.price || !payload.stock || !payload.image || !payload.description) return;
  if (id) {
    products = products.map(product => product.id === id ? { ...product, ...payload } : product);
  } else {
    products.unshift({ id: crypto.randomUUID(), ...payload });
  }
  persistState();
  renderAdmin();
  form.reset();
}

function publishChanges() {
  publishedProducts = products.filter(product => product.active);
  persistState();
  render();
}

function toggleProduct(id) {
  products = products.map(product => product.id === id ? { ...product, active: !product.active } : product);
  persistState();
  render();
}

function editProduct(id) {
  const product = products.find(item => item.id === id);
  if (product) openProductForm(product);
}

function updateProductPrice(id) {
  const input = document.getElementById(`price-${id}`);
  if (!input) return;
  const price = Number(input.value);
  if (!Number.isFinite(price) || price < 0) return;
  products = products.map(product => product.id === id ? { ...product, price } : product);
  persistState();
  render();
}

function removeProduct(id) {
  products = products.map(product => product.id === id ? { ...product, active: false } : product);
  persistState();
  render();
}

function changeOrderStatus(id) {
  orders = orders.map(order => order.id === id ? { ...order, status: order.status === 'Shipped' ? 'Pending' : 'Shipped' } : order);
  persistState();
  renderAdmin();
}

function openAuthModal() {
  document.getElementById('authModal')?.classList.remove('hidden');
}

function closeAuthModal() {
  document.getElementById('authModal')?.classList.add('hidden');
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  const name = form.name.value.trim();
  const existing = users.find(user => user.email === email);
  if (existing) {
    if (existing.password !== password) return;
    session = { userId: existing.id };
  } else {
    const newUser = { id: crypto.randomUUID(), name: name || 'Customer', email, password, role: 'customer' };
    users.push(newUser);
    session = { userId: newUser.id };
  }
  persistState();
  closeAuthModal();
  render();
}

function logout() {
  session = null;
  persistState();
  render();
}

function checkout() {
  if (!cart.length) return;
  const user = users.find(item => item.id === session?.userId);
  if (!user) return;
  const subtotal = cart.reduce((sum, entry) => {
    const product = products.find(item => item.id === entry.id);
    return sum + (product ? product.price * entry.qty : 0);
  }, 0);

  cart.forEach(entry => {
    const product = products.find(item => item.id === entry.id);
    if (product) product.stock = Math.max(0, product.stock - entry.qty);
  });

  const order = { id: crypto.randomUUID(), userId: user.id, items: cart.map(entry => ({ ...products.find(product => product.id === entry.id), qty: entry.qty })), total: subtotal, status: 'Pending' };
  orders.push(order);
  cart = [];
  persistState();
  render();
  alert('Order placed successfully.');
}

function init() {
  ensureDefaultUser();
  render();
  document.getElementById('authForm')?.addEventListener('submit', handleAuthSubmit);
  document.getElementById('closeModal')?.addEventListener('click', closeAuthModal);
  document.getElementById('checkoutBtn')?.addEventListener('click', checkout);
  document.getElementById('authToggle')?.addEventListener('click', openAuthModal);
  document.getElementById('searchInput')?.addEventListener('input', renderCatalog);
  document.getElementById('categoryFilter')?.addEventListener('change', renderCatalog);
}

document.addEventListener('DOMContentLoaded', init);
window.addToCart = addToCart;
window.updateCart = updateCart;
window.toggleProduct = toggleProduct;
window.editProduct = editProduct;
window.updateProductPrice = updateProductPrice;
window.removeProduct = removeProduct;
window.openProductForm = openProductForm;
window.publishChanges = publishChanges;
window.changeOrderStatus = changeOrderStatus;
