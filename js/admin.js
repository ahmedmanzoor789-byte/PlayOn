/* ============================================================
   Sparky Store - Admin dashboard
   Manage products & orders. Backed by localStorage.
   ============================================================ */

(function () {
  // ---- Tabs ----
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`.admin-panel[data-panel="${tab.dataset.tab}"]`).classList.add('active');
    });
  });

  // ---- Stats ----
  function renderStats() {
    const products = DB.getProducts();
    const orders = DB.getOrders();
    const revenue = orders.reduce((s, o) => s + o.total, 0);
    document.getElementById('stats').innerHTML = `
      <div class="stat-card"><div class="label">Products</div><div class="value">${products.length}</div></div>
      <div class="stat-card"><div class="label">Orders</div><div class="value">${orders.length}</div></div>
      <div class="stat-card"><div class="label">Revenue</div><div class="value">${Store.money(revenue)}</div></div>
      <div class="stat-card"><div class="label">Pending</div><div class="value">${orders.filter(o => o.status === 'Pending').length}</div></div>
    `;
  }

  // ---- Products table ----
  function renderProducts() {
    const tbody = document.querySelector('#products-table tbody');
    tbody.innerHTML = DB.getProducts().map(p => `
      <tr>
        <td style="display:flex; align-items:center; gap:.75rem;">
          <img src="${p.image}" style="width:40px; height:52px; object-fit:cover; border-radius:6px;">
          <span style="font-weight:600;">${p.name}</span>
        </td>
        <td>${p.category}</td>
        <td>${Store.money(p.price)}</td>
        <td>${p.stock}</td>
        <td>${p.featured ? '⭐' : '—'}</td>
        <td style="white-space:nowrap;">
          <button class="btn btn-ghost btn-sm edit" data-id="${p.id}">Edit</button>
          <button class="btn btn-ghost btn-sm delete" data-id="${p.id}" style="color:var(--danger);">Delete</button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.edit').forEach(b =>
      b.addEventListener('click', () => openModal(DB.getProduct(b.dataset.id))));
    tbody.querySelectorAll('.delete').forEach(b =>
      b.addEventListener('click', () => {
        if (confirm('Delete this product?')) {
          DB.deleteProduct(b.dataset.id);
          renderProducts(); renderStats();
          Store.toast('Product deleted');
        }
      }));
  }

  // ---- Orders table ----
  function renderOrders() {
    const orders = DB.getOrders();
    const tbody = document.querySelector('#orders-table tbody');
    const empty = document.getElementById('orders-empty');
    const table = document.getElementById('orders-table');

    if (!orders.length) { table.style.display = 'none'; empty.style.display = 'block'; return; }
    table.style.display = ''; empty.style.display = 'none';

    const badgeClass = { Pending: 'badge-pending', Shipped: 'badge-shipped', Delivered: 'badge-delivered' };
    tbody.innerHTML = orders.map(o => `
      <tr>
        <td style="font-weight:600;">${o.id}</td>
        <td>${new Date(o.date).toLocaleDateString()}</td>
        <td>${o.customer}<br><small style="color:var(--ink-soft);">${o.email}</small></td>
        <td>${o.items.reduce((s, i) => s + i.qty, 0)}</td>
        <td>${Store.money(o.total)}</td>
        <td>
          <select class="status-select" data-id="${o.id}" style="padding:.3rem .5rem; border:1px solid var(--line); border-radius:6px;">
            ${['Pending', 'Shipped', 'Delivered'].map(s =>
              `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('.status-select').forEach(sel =>
      sel.addEventListener('change', () => {
        DB.updateOrderStatus(sel.dataset.id, sel.value);
        renderStats();
        Store.toast('Order updated');
      }));
  }

  // ---- Modal ----
  const backdrop = document.getElementById('modal-backdrop');
  const form = document.getElementById('product-form');

  function openModal(product) {
    document.getElementById('modal-title').textContent = product ? 'Edit product' : 'Add product';
    form.reset();
    form.id.value = product ? product.id : '';
    if (product) {
      form.name.value = product.name;
      form.category.value = product.category;
      form.price.value = product.price;
      form.stock.value = product.stock;
      form.featured.checked = !!product.featured;
      form.image.value = product.image;
      form.colors.value = product.colors.join(', ');
      form.sizes.value = product.sizes.join(', ');
      form.description.value = product.description;
    }
    backdrop.style.display = 'flex';
  }
  function closeModal() { backdrop.style.display = 'none'; }

  document.getElementById('add-product').addEventListener('click', () => openModal(null));
  document.getElementById('modal-close').addEventListener('click', closeModal);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    const product = {
      id: d.id || 'p' + Date.now(),
      name: d.name,
      category: d.category,
      price: parseFloat(d.price),
      stock: parseInt(d.stock),
      featured: form.featured.checked,
      image: d.image,
      colors: d.colors.split(',').map(s => s.trim()).filter(Boolean),
      sizes: d.sizes.split(',').map(s => s.trim()).filter(Boolean),
      description: d.description
    };
    DB.upsertProduct(product);
    closeModal();
    renderProducts(); renderStats();
    Store.toast('Product saved');
  });

  // ---- Reset ----
  document.getElementById('reset-products').addEventListener('click', () => {
    if (confirm('Reset all products to the demo data? This removes your custom products.')) {
      DB.resetProducts();
      renderProducts(); renderStats();
      Store.toast('Demo data restored');
    }
  });

  // ---- Init ----
  renderStats();
  renderProducts();
  renderOrders();
})();
