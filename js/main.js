/* ============================================================
   Sparky Store - Shared site logic
   ============================================================ */

const Store = {
  money(n) { return '$' + Number(n).toFixed(2); },

  cartCount() {
    return DB.getCart().reduce((sum, i) => sum + i.qty, 0);
  },

  updateCartBadge() {
    const el = document.querySelector('.cart-count');
    if (!el) return;
    const count = this.cartCount();
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  },

  addToCart(productId, color, size, qty = 1) {
    const product = DB.getProduct(productId);
    if (!product) return;
    const cart = DB.getCart();
    const key = `${productId}|${color}|${size}`;
    const existing = cart.find(i => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key, productId, name: product.name, price: product.price,
        image: product.image, color, size, qty
      });
    }
    DB.saveCart(cart);
    this.updateCartBadge();
    this.toast('Added to cart');
  },

  removeFromCart(key) {
    DB.saveCart(DB.getCart().filter(i => i.key !== key));
    this.updateCartBadge();
  },

  setQty(key, qty) {
    const cart = DB.getCart();
    const item = cart.find(i => i.key === key);
    if (item) { item.qty = Math.max(1, qty); DB.saveCart(cart); }
    this.updateCartBadge();
  },

  cartSubtotal() {
    return DB.getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  toast(msg) {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
};

// ---- Nav: mobile toggle + active link + badge ----
document.addEventListener('DOMContentLoaded', () => {
  Store.updateCartBadge();

  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
});
