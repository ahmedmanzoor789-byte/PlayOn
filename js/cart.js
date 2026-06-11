/* ============================================================
   Sparky Store - Cart page
   ============================================================ */

(function () {
  const root = document.getElementById('cart-root');
  const SHIPPING_THRESHOLD = 75;
  const SHIPPING_COST = 6.99;

  function render() {
    const cart = DB.getCart();

    if (!cart.length) {
      root.innerHTML = `
        <div class="empty-state">
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <a href="shop.html" class="btn btn-primary" style="margin-top:1rem;">Start shopping</a>
        </div>`;
      return;
    }

    const subtotal = Store.cartSubtotal();
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + shipping;

    root.innerHTML = `
      <div class="cart-layout">
        <div class="cart-items">
          ${cart.map(item => `
            <div class="cart-item" data-key="${item.key}">
              <img src="${item.image}" alt="${item.name}">
              <div>
                <div style="font-weight:600;">${item.name}</div>
                <div class="meta">${item.color} · Size ${item.size}</div>
                <div class="qty-control" style="margin-top:.5rem;">
                  <button class="qm" aria-label="Decrease">−</button>
                  <input class="qi" type="number" value="${item.qty}" min="1">
                  <button class="qp" aria-label="Increase">+</button>
                </div>
                <button class="remove">Remove</button>
              </div>
              <div style="font-weight:700; white-space:nowrap;">${Store.money(item.price * item.qty)}</div>
            </div>
          `).join('')}
        </div>

        <aside class="summary">
          <h3>Order summary</h3>
          <div class="summary-row"><span>Subtotal</span><span>${Store.money(subtotal)}</span></div>
          <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : Store.money(shipping)}</span></div>
          ${shipping > 0 ? `<div class="notice">Add ${Store.money(SHIPPING_THRESHOLD - subtotal)} more for free shipping.</div>` : ''}
          <div class="summary-row total"><span>Total</span><span>${Store.money(total)}</span></div>
          <a href="checkout.html" class="btn btn-primary btn-block" style="margin-top:1rem;">Proceed to checkout</a>
          <a href="shop.html" class="btn btn-ghost btn-block" style="margin-top:.5rem;">Continue shopping</a>
        </aside>
      </div>
    `;

    root.querySelectorAll('.cart-item').forEach(row => {
      const key = row.dataset.key;
      const input = row.querySelector('.qi');
      row.querySelector('.qm').addEventListener('click', () => { Store.setQty(key, parseInt(input.value) - 1); render(); });
      row.querySelector('.qp').addEventListener('click', () => { Store.setQty(key, parseInt(input.value) + 1); render(); });
      input.addEventListener('change', () => { Store.setQty(key, parseInt(input.value) || 1); render(); });
      row.querySelector('.remove').addEventListener('click', () => { Store.removeFromCart(key); render(); });
    });
  }

  render();
})();
