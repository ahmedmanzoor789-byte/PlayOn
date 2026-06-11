/* ============================================================
   Sparky Store - Checkout page
   NOTE: This is a DEMO checkout. No real payment is processed.
   To take real card payments, integrate Stripe Checkout with a
   backend endpoint (see README "Going further").
   ============================================================ */

(function () {
  const root = document.getElementById('checkout-root');
  const SHIPPING_THRESHOLD = 75;
  const SHIPPING_COST = 6.99;

  const cart = DB.getCart();
  if (!cart.length) {
    root.innerHTML = `
      <div class="empty-state">
        <h3>Your cart is empty</h3>
        <a href="shop.html" class="btn btn-primary" style="margin-top:1rem;">Start shopping</a>
      </div>`;
    return;
  }

  const subtotal = Store.cartSubtotal();
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  root.innerHTML = `
    <div class="cart-layout">
      <form id="checkout-form">
        <div class="notice">💳 Demo checkout — no real payment is taken. Submitting places a sample order.</div>

        <h3 style="margin-bottom:1rem;">Contact</h3>
        <div class="form-grid">
          <div class="field full"><label>Email</label><input type="email" name="email" required placeholder="you@example.com"></div>
        </div>

        <h3 style="margin:2rem 0 1rem;">Shipping address</h3>
        <div class="form-grid">
          <div class="field"><label>First name</label><input name="firstName" required></div>
          <div class="field"><label>Last name</label><input name="lastName" required></div>
          <div class="field full"><label>Address</label><input name="address" required></div>
          <div class="field"><label>City</label><input name="city" required></div>
          <div class="field"><label>Postal code</label><input name="zip" required></div>
          <div class="field full"><label>Country</label>
            <select name="country" required>
              <option value="">Select…</option>
              <option>United States</option><option>United Kingdom</option>
              <option>Canada</option><option>Australia</option><option>Pakistan</option><option>Other</option>
            </select>
          </div>
        </div>

        <h3 style="margin:2rem 0 1rem;">Payment</h3>
        <div class="form-grid">
          <div class="field full"><label>Card number</label><input name="card" placeholder="4242 4242 4242 4242" maxlength="19"></div>
          <div class="field"><label>Expiry</label><input name="exp" placeholder="MM/YY" maxlength="5"></div>
          <div class="field"><label>CVC</label><input name="cvc" placeholder="123" maxlength="4"></div>
        </div>

        <button type="submit" class="btn btn-primary btn-block" style="margin-top:1.5rem;">Place order · ${Store.money(total)}</button>
      </form>

      <aside class="summary">
        <h3>Order summary</h3>
        ${cart.map(i => `
          <div class="summary-row">
            <span>${i.name} <span style="opacity:.6;">×${i.qty}</span><br><small>${i.color} · ${i.size}</small></span>
            <span>${Store.money(i.price * i.qty)}</span>
          </div>`).join('')}
        <div class="summary-row" style="border-top:1px solid var(--line); padding-top:1rem; margin-top:1rem;"><span>Subtotal</span><span>${Store.money(subtotal)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : Store.money(shipping)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${Store.money(total)}</span></div>
      </aside>
    </div>
  `;

  document.getElementById('checkout-form').addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());

    const order = {
      id: 'ORD-' + Date.now().toString().slice(-8),
      date: new Date().toISOString(),
      customer: `${data.firstName} ${data.lastName}`,
      email: data.email,
      address: `${data.address}, ${data.city} ${data.zip}, ${data.country}`,
      items: cart,
      subtotal, shipping, total,
      status: 'Pending'
    };

    DB.saveOrder(order);
    DB.clearCart();
    Store.updateCartBadge();

    root.innerHTML = `
      <div class="empty-state">
        <div style="font-size:3rem;">✅</div>
        <h3>Order confirmed!</h3>
        <p>Thank you, ${data.firstName}. Your order <strong>${order.id}</strong> has been placed.</p>
        <p>A confirmation was "sent" to ${data.email}.</p>
        <div style="margin-top:1.5rem; display:flex; gap:.75rem; justify-content:center;">
          <a href="shop.html" class="btn btn-primary">Continue shopping</a>
          <a href="admin.html" class="btn btn-outline">View in admin</a>
        </div>
      </div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
