/* ============================================================
   Sparky Store - Shop / catalog page
   ============================================================ */

(function () {
  const params = new URLSearchParams(location.search);
  const initialCategory = params.get('category');

  const state = {
    categories: new Set(initialCategory ? [initialCategory] : []),
    sizes: new Set(),
    colors: new Set(),
    sort: 'featured'
  };

  const products = DB.getProducts();
  const allCategories = [...new Set(products.map(p => p.category))];
  const allSizes = [...new Set(products.flatMap(p => p.sizes))];
  const allColors = [...new Set(products.flatMap(p => p.colors))];

  if (initialCategory) {
    document.getElementById('shop-title').textContent = initialCategory;
    document.querySelector('.breadcrumb').innerHTML =
      `<a href="index.html">Home</a> / <a href="shop.html">Shop</a> / ${initialCategory}`;
  }

  // Build filter checkboxes
  function checkbox(group, value, checked) {
    return `<label class="filter-option">
      <input type="checkbox" data-group="${group}" value="${value}" ${checked ? 'checked' : ''}>
      <span>${value}</span>
    </label>`;
  }
  document.getElementById('filter-categories').innerHTML =
    allCategories.map(c => checkbox('categories', c, state.categories.has(c))).join('');
  document.getElementById('filter-sizes').innerHTML =
    allSizes.map(s => checkbox('sizes', s, false)).join('');
  document.getElementById('filter-colors').innerHTML =
    allColors.map(c => checkbox('colors', c, false)).join('');

  document.querySelectorAll('.filters input[type=checkbox]').forEach(cb => {
    cb.addEventListener('change', () => {
      const set = state[cb.dataset.group];
      cb.checked ? set.add(cb.value) : set.delete(cb.value);
      render();
    });
  });

  document.getElementById('sort-select').addEventListener('change', e => {
    state.sort = e.target.value;
    render();
  });

  document.getElementById('clear-filters').addEventListener('click', () => {
    state.categories.clear(); state.sizes.clear(); state.colors.clear();
    document.querySelectorAll('.filters input[type=checkbox]').forEach(cb => cb.checked = false);
    render();
  });

  function filtered() {
    let list = products.filter(p => {
      if (state.categories.size && !state.categories.has(p.category)) return false;
      if (state.sizes.size && !p.sizes.some(s => state.sizes.has(s))) return false;
      if (state.colors.size && !p.colors.some(c => state.colors.has(c))) return false;
      return true;
    });
    switch (state.sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: list.sort((a, b) => (b.featured === true) - (a.featured === true));
    }
    return list;
  }

  const colorMap = {
    Black:'#111', White:'#fff', Navy:'#1e293b', Indigo:'#4338ca', Stone:'#a8a29e',
    Camel:'#c19a6b', Charcoal:'#36454f', Cream:'#f5f0e1', Forest:'#228b22', Burgundy:'#800020',
    Khaki:'#c3b091', Olive:'#808000', Grey:'#9ca3af', Maroon:'#800000', Sky:'#87ceeb',
    Sand:'#e3d5b8', Indigo2:'#3f51b5'
  };

  function render() {
    const list = filtered();
    const grid = document.getElementById('shop-grid');
    const empty = document.getElementById('empty');
    document.getElementById('result-count').textContent =
      `${list.length} product${list.length === 1 ? '' : 's'}`;

    if (!list.length) { grid.innerHTML = ''; empty.style.display = 'block'; return; }
    empty.style.display = 'none';

    grid.innerHTML = list.map(p => `
      <a class="product-card" href="product.html?id=${p.id}">
        <div class="thumb"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
        <div class="info">
          <span class="cat">${p.category}</span>
          <span class="name">${p.name}</span>
          <div class="swatches">
            ${p.colors.map(c => `<span class="swatch" title="${c}" style="background:${colorMap[c] || '#ccc'}"></span>`).join('')}
          </div>
          <span class="price">${Store.money(p.price)}</span>
        </div>
      </a>
    `).join('');
  }

  render();
})();
