/* ============================================================
   Sparky Store - Product detail page
   ============================================================ */

(function () {
  const id = new URLSearchParams(location.search).get('id');
  const product = DB.getProduct(id);
  const root = document.getElementById('product-root');

  if (!product) {
    root.innerHTML = `
      <div class="empty-state">
        <h3>Product not found</h3>
        <p>This item may have been removed.</p>
        <a href="shop.html" class="btn btn-primary" style="margin-top:1rem;">Back to shop</a>
      </div>`;
    return;
  }

  document.title = `${product.name} — Sparky`;

  const colorMap = {
    Black:'#111', White:'#fff', Navy:'#1e293b', Indigo:'#4338ca', Stone:'#a8a29e',
    Camel:'#c19a6b', Charcoal:'#36454f', Cream:'#f5f0e1', Forest:'#228b22', Burgundy:'#800020',
    Khaki:'#c3b091', Olive:'#808000', Grey:'#9ca3af', Maroon:'#800000', Sky:'#87ceeb', Sand:'#e3d5b8'
  };

  let selColor = product.colors[0];
  let selSize = null;

  root.innerHTML = `
    <div class="breadcrumb">
      <a href="index.html">Home</a> / <a href="shop.html">Shop</a> /
      <a href="shop.html?category=${encodeURIComponent(product.category)}">${product.category}</a> / ${product.name}
    </div>
    <div class="detail">
      <div class="gallery">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="detail-info">
        <span class="cat">${product.category}</span>
        <h1>${product.name}</h1>
        <div class="price">${Store.money(product.price)}</div>
        <p class="desc">${product.description}</p>

        <div class="option-row">
          <label>Colour: <span id="sel-color">${selColor}</span></label>
          <div class="options" id="color-options">
            ${product.colors.map((c, i) => `
              <span class="option-pill ${i===0?'selected':''}" data-color="${c}">
                <span class="swatch" style="background:${colorMap[c]||'#ccc'}; display:inline-block; margin-right:6px; vertical-align:middle;"></span>${c}
              </span>`).join('')}
          </div>
        </div>

        <div class="option-row">
          <label>Size</label>
          <div class="options" id="size-options">
            ${product.sizes.map(s => `<span class="option-pill" data-size="${s}">${s}</span>`).join('')}
          </div>
        </div>

        <div class="option-row">
          <label>Quantity</label>
          <div class="qty-control">
            <button id="qty-minus" aria-label="Decrease">−</button>
            <input id="qty-input" type="number" value="1" min="1" />
            <button id="qty-plus" aria-label="Increase">+</button>
          </div>
        </div>

        <button class="btn btn-primary btn-block" id="add-btn" style="margin-top:.5rem;">Add to cart</button>
        <p style="color:var(--ink-soft); font-size:.85rem; margin-top:1rem;">
          ${product.stock > 10 ? '✓ In stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of stock'} ·
          Free shipping over $75
        </p>
      </div>
    </div>
  `;

  // Color selection
  root.querySelectorAll('#color-options .option-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      root.querySelectorAll('#color-options .option-pill').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      selColor = pill.dataset.color;
      document.getElementById('sel-color').textContent = selColor;
    });
  });

  // Size selection
  root.querySelectorAll('#size-options .option-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      root.querySelectorAll('#size-options .option-pill').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      selSize = pill.dataset.size;
    });
  });

  // Quantity
  const qtyInput = document.getElementById('qty-input');
  document.getElementById('qty-minus').addEventListener('click', () =>
    qtyInput.value = Math.max(1, parseInt(qtyInput.value || 1) - 1));
  document.getElementById('qty-plus').addEventListener('click', () =>
    qtyInput.value = parseInt(qtyInput.value || 1) + 1);

  // Add to cart
  document.getElementById('add-btn').addEventListener('click', () => {
    if (!selSize) { Store.toast('Please select a size'); return; }
    Store.addToCart(product.id, selColor, selSize, Math.max(1, parseInt(qtyInput.value || 1)));
  });
})();
