const navItems = [
  { label: 'Home', href: 'index.html' },
  { label: 'Shop', href: 'shop.html' },
  { label: 'Shoes', href: 'shoes.html' },
  { label: 'T-Shirts', href: 'tshirts.html' },
  { label: 'Hoodies', href: 'hoodies.html' },
  { label: 'New Arrivals', href: 'new-arrivals.html' },
  { label: 'About Us', href: 'about.html' },
  { label: 'Contact Us', href: 'contact.html' },
  { label: 'Cart', href: 'cart.html' },
  { label: 'Checkout', href: 'checkout.html' }
];

const products = [
  { id: 'air-volt', name: 'Air Volt Runner', category: 'shoes', price: 148, sizes: ['8','9','10','11'], image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', description: 'Lightweight comfort engineered for city movement.', badge: 'Best Seller', featured: true, newArrival: false, bestseller: true },
  { id: 'city-graph', name: 'City Graph Tee', category: 'tshirts', price: 48, sizes: ['S','M','L','XL'], image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80', description: 'Premium cotton with a sharp urban print.', badge: 'New', featured: true, newArrival: true, bestseller: false },
  { id: 'night-shell', name: 'Night Shell Hoodie', category: 'hoodies', price: 98, sizes: ['S','M','L','XL'], image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', description: 'Heavyweight fleece with elevated street utility.', badge: 'Limited', featured: true, newArrival: true, bestseller: true },
  { id: 'drop-grid', name: 'Drop Grid Jacket', category: 'hoodies', price: 118, sizes: ['S','M','L','XL'], image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80', description: 'Structured layering with bold contrast stitching.', badge: 'Editor Pick', featured: false, newArrival: true, bestseller: false },
  { id: 'nova-sneaker', name: 'Nova Sneaker', category: 'shoes', price: 162, sizes: ['7','8','9','10'], image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80', description: 'Low-profile silhouette built for all-day wear.', badge: 'Premium', featured: false, newArrival: false, bestseller: true },
  { id: 'signal-tee', name: 'Signal Tee', category: 'tshirts', price: 44, sizes: ['S','M','L'], image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80', description: 'Soft heavyweight cotton with a clean logo.', badge: 'Classic', featured: false, newArrival: false, bestseller: true },
  { id: 'phase-hood', name: 'Phase Hoodie', category: 'hoodies', price: 92, sizes: ['S','M','L','XL'], image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', description: 'Minimal design with a premium brushed finish.', badge: 'Trending', featured: false, newArrival: true, bestseller: false },
  { id: 'pulse-sneaker', name: 'Pulse Sneaker', category: 'shoes', price: 136, sizes: ['8','9','10','11'], image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80', description: 'Architectural cushioning with polished detailing.', badge: 'Fresh Drop', featured: false, newArrival: true, bestseller: true },
  { id: 'mono-tee', name: 'Mono Tee', category: 'tshirts', price: 52, sizes: ['S','M','L','XL'], image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80', description: 'Signature cut with a refined matte texture.', badge: 'New', featured: false, newArrival: true, bestseller: false }
];

function getCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path.replace('.html', '');
}

function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const page = getCurrentPage();
  header.innerHTML = `
    <div class="container">
      <nav class="navbar">
        <a href="index.html" class="brand">Street <span>Life</span></a>
        <button class="menu-toggle" aria-label="Toggle navigation">☰</button>
        <div class="nav-links" id="nav-links">
          ${navItems.map(item => `<a class="${page === item.href.replace('.html','') ? 'active' : ''}" href="${item.href}">${item.label}</a>`).join('')}
        </div>
        <a href="cart.html" class="cart-pill">Cart <span class="cart-count" id="cart-count">0</span></a>
      </nav>
    </div>
  `;

  const toggle = header.querySelector('.menu-toggle');
  const links = header.querySelector('.nav-links');
  toggle?.addEventListener('click', () => links?.classList.toggle('open'));
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>Street Life</h4>
          <p>Modern streetwear built for movement, attitude, and everyday confidence.</p>
        </div>
        <div>
          <h4>Visit Us</h4>
          <p>32 Mercer Street<br>New York, NY 10013</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p><a href="mailto:hello@streetlife.com">hello@streetlife.com</a><br>+1 (212) 555-0198</p>
        </div>
        <div>
          <h4>Follow</h4>
          <p><a href="#">Instagram</a><br><a href="#">TikTok</a><br><a href="#">X</a></p>
        </div>
      </div>
      <div class="copyright">© Street Life. All Rights Reserved.</div>
    </div>
  `;
}

function getCart() {
  const stored = localStorage.getItem('streetlife-cart');
  return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
  localStorage.setItem('streetlife-cart', JSON.stringify(cart));
}

function updateCartCount() {
  const count = document.getElementById('cart-count');
  if (!count) return;
  const cart = getCart();
  const amount = cart.reduce((sum, item) => sum + item.quantity, 0);
  count.textContent = amount;
}

function ensureToastContainer() {
  let container = document.getElementById('toast-stack');
  if (container) return container;
  container = document.createElement('div');
  container.id = 'toast-stack';
  container.className = 'toast-stack';
  document.body.appendChild(container);
  return container;
}

function showToast(title, message) {
  const container = ensureToastContainer();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<strong>${title}</strong><small>${message}</small>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1; else cart.push({ id, quantity: 1 });
  saveCart(cart);
  updateCartCount();
  const product = getProductById(id);
  showToast('Added to cart', `${product?.name || 'Item'} is now ready for checkout.`);
  refreshCurrentPage();
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  updateCartCount();
  const product = getProductById(id);
  showToast('Removed from cart', `${product?.name || 'Item'} was removed from your cart.`);
  refreshCurrentPage();
}

function getCartItemQuantity(id) {
  const cart = getCart();
  return cart.find(item => item.id === id)?.quantity || 0;
}

function getProductById(id) {
  return products.find(product => product.id === id);
}

function createProductCard(product) {
  const cartQty = getCartItemQuantity(product.id);
  const inCart = cartQty > 0;
  return `
    <article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.name}">
      <div class="product-meta">
        <div class="product-top">
          <span class="badge">${product.badge}</span>
          <span class="muted">${product.category}</span>
        </div>
        <h3>${product.name}</h3>
        <p class="muted">${product.description}</p>
        <div class="sizes">${product.sizes.map(size => `<span class="size-pill">${size}</span>`).join('')}</div>
        <div class="price-row">
          <span class="price">$${product.price}</span>
          <div class="cart-inline-actions">
            <button class="btn ${inCart ? 'btn-secondary' : 'btn-accent'}" onclick="addToCart('${product.id}')">${inCart ? `In Cart (${cartQty})` : 'Add to Cart'}</button>
            ${inCart ? `<button class="btn remove-btn" onclick="removeFromCart('${product.id}')">Remove</button>` : ''}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(containerId, filter = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  let filtered = products.filter(product => {
    if (filter.featured && !product.featured) return false;
    if (filter.newArrival && !product.newArrival) return false;
    if (filter.bestseller && !product.bestseller) return false;
    if (filter.category && product.category !== filter.category) return false;
    return true;
  });
  container.innerHTML = filtered.map(createProductCard).join('');
}

function renderShopPage() {
  const searchInput = document.getElementById('shop-search');
  const categorySelect = document.getElementById('shop-category');
  const grid = document.getElementById('shop-grid');
  if (!grid) return;

  const applyFilters = () => {
    const query = searchInput?.value.toLowerCase() || '';
    const category = categorySelect?.value || '';
    const filtered = products.filter(product => {
      const matchesQuery = `${product.name} ${product.description}`.toLowerCase().includes(query);
      const matchesCategory = !category || product.category === category;
      return matchesQuery && matchesCategory;
    });
    grid.innerHTML = filtered.map(createProductCard).join('');
  };

  searchInput?.addEventListener('input', applyFilters);
  categorySelect?.addEventListener('change', applyFilters);
  applyFilters();
}

function renderCartPage() {
  const container = document.getElementById('cart-items');
  const summary = document.getElementById('cart-summary');
  if (!container) return;

  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = '<div class="empty-state">Your cart is empty. Add a few pieces from the latest drops.</div>';
    if (summary) summary.innerHTML = '<strong>Total</strong><span>$0</span>';
    return;
  }

  const itemsMarkup = cart.map(item => {
    const product = getProductById(item.id);
    if (!product) return '';
    return `
      <div class="cart-item">
        <div class="cart-item__info">
          <img src="${product.image}" alt="${product.name}">
          <div>
            <h3>${product.name}</h3>
            <p class="muted">${product.category}</p>
            <strong>$${product.price * item.quantity}</strong>
          </div>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty('${product.id}', -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty('${product.id}', 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart('${product.id}')">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = itemsMarkup;

  const subtotal = cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  if (summary) {
    summary.innerHTML = `
      <div><strong>Estimated Total</strong><p class="muted">Shipping and taxes calculated at checkout.</p></div>
      <div class="cart-actions">
        <a class="btn btn-primary" href="checkout.html">Proceed to Checkout</a>
        <span class="price">$${subtotal}</span>
      </div>
    `;
  }
}

function renderCheckoutPage() {
  const items = document.getElementById('checkout-items');
  const total = document.getElementById('checkout-total');
  const status = document.getElementById('checkout-status');
  if (!items) return;

  const cart = getCart();
  if (!cart.length) {
    items.innerHTML = '<div class="empty-state">Your cart is empty. Add a few pieces before checkout.</div>';
    if (total) total.textContent = '$0';
    if (status) status.innerHTML = '';
    return;
  }

  const subtotal = cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  items.innerHTML = cart.map(item => {
    const product = getProductById(item.id);
    if (!product) return '';
    return `
      <div class="cart-item">
        <div class="cart-item__info">
          <img src="${product.image}" alt="${product.name}">
          <div>
            <h3>${product.name}</h3>
            <p class="muted">${item.quantity} × $${product.price}</p>
          </div>
        </div>
        <strong>$${product.price * item.quantity}</strong>
      </div>
    `;
  }).join('');

  if (total) total.textContent = `$${subtotal}`;
}

function attachCheckoutForm() {
  const form = document.getElementById('checkout-form');
  const status = document.getElementById('checkout-status');
  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const nameInput = form.querySelector('[name="name"]');
    const name = nameInput?.value?.trim() || 'friend';
    saveCart([]);
    updateCartCount();
    renderCheckoutPage();
    if (status) {
      status.innerHTML = `
        <div class="checkout-success">
          <strong>Order confirmed.</strong>
          <p class="muted">Thanks, ${name}. Your Street Life order is on the way.</p>
        </div>
      `;
    }
    form.reset();
  });
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    const updated = cart.filter(entry => entry.id !== id);
    saveCart(updated);
  } else {
    saveCart(cart);
  }
  updateCartCount();
  refreshCurrentPage();
}

function attachNewsletter() {
  const form = document.getElementById('newsletter-form');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    const input = form.querySelector('input');
    if (input) {
      alert(`Thanks, ${input.value || 'friend'}! You’re on the Street Life list.`);
      form.reset();
    }
  });
}

function refreshCurrentPage() {
  const page = getCurrentPage();
  if (page === 'shop') renderShopPage();
  if (page === 'index') {
    renderProducts('featured-products', { featured: true });
    renderProducts('new-arrivals', { newArrival: true });
    renderProducts('best-sellers', { bestseller: true });
  }
  if (page === 'shoes') renderProducts('shop-grid', { category: 'shoes' });
  if (page === 'tshirts') renderProducts('shop-grid', { category: 'tshirts' });
  if (page === 'hoodies') renderProducts('shop-grid', { category: 'hoodies' });
  if (page === 'new-arrivals') renderProducts('shop-grid', { newArrival: true });
  if (page === 'cart') renderCartPage();
  if (page === 'checkout') {
    renderCheckoutPage();
    attachCheckoutForm();
  }
}

function init() {
  renderHeader();
  renderFooter();
  updateCartCount();
  attachNewsletter();
  refreshCurrentPage();
}

document.addEventListener('DOMContentLoaded', init);
