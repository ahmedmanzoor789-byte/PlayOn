/* ============================================================
   Sparky Store - Data Layer
   Uses localStorage as a lightweight "database".
   Seeds default products on first load.
   ============================================================ */

const DB = {
  PRODUCTS_KEY: 'sparky_products',
  CART_KEY: 'sparky_cart',
  ORDERS_KEY: 'sparky_orders',

  defaultProducts: [
    {
      id: 'p1',
      name: 'Classic Cotton Tee',
      category: 'Tops',
      price: 24.99,
      colors: ['Black', 'White', 'Navy'],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      description: 'A timeless cotton tee with a relaxed fit. Soft, breathable, and built to last.',
      stock: 50, featured: true
    },
    {
      id: 'p2',
      name: 'Slim Fit Denim Jeans',
      category: 'Bottoms',
      price: 59.99,
      colors: ['Indigo', 'Black', 'Stone'],
      sizes: ['28', '30', '32', '34', '36'],
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
      description: 'Premium stretch denim with a modern slim cut. All-day comfort meets sharp style.',
      stock: 40, featured: true
    },
    {
      id: 'p3',
      name: 'Wool Blend Overcoat',
      category: 'Outerwear',
      price: 149.99,
      colors: ['Camel', 'Charcoal'],
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80',
      description: 'A tailored wool-blend overcoat that elevates any outfit. Warm, structured, and refined.',
      stock: 20, featured: true
    },
    {
      id: 'p4',
      name: 'Knit Pullover Sweater',
      category: 'Tops',
      price: 49.99,
      colors: ['Cream', 'Forest', 'Burgundy'],
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
      description: 'Cozy ribbed-knit pullover for cooler days. Effortless layering essential.',
      stock: 35, featured: false
    },
    {
      id: 'p5',
      name: 'Chino Trousers',
      category: 'Bottoms',
      price: 44.99,
      colors: ['Khaki', 'Navy', 'Olive'],
      sizes: ['28', '30', '32', '34', '36'],
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      description: 'Versatile cotton chinos that move from office to weekend with ease.',
      stock: 45, featured: false
    },
    {
      id: 'p6',
      name: 'Leather Sneakers',
      category: 'Footwear',
      price: 89.99,
      colors: ['White', 'Black'],
      sizes: ['7', '8', '9', '10', '11', '12'],
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=80',
      description: 'Minimalist leather sneakers with a cushioned sole. Clean look, all-day comfort.',
      stock: 30, featured: true
    },
    {
      id: 'p7',
      name: 'Hooded Sweatshirt',
      category: 'Tops',
      price: 54.99,
      colors: ['Grey', 'Black', 'Maroon'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80',
      description: 'Heavyweight fleece hoodie with a soft brushed interior. Street-ready comfort.',
      stock: 60, featured: false
    },
    {
      id: 'p8',
      name: 'Linen Summer Shirt',
      category: 'Tops',
      price: 39.99,
      colors: ['White', 'Sky', 'Sand'],
      sizes: ['S', 'M', 'L', 'XL'],
      image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
      description: 'Breathable linen shirt perfect for warm days. Light, airy, and effortlessly stylish.',
      stock: 25, featured: false
    }
  ],

  // ---- Products ----
  getProducts() {
    const raw = localStorage.getItem(this.PRODUCTS_KEY);
    if (!raw) {
      localStorage.setItem(this.PRODUCTS_KEY, JSON.stringify(this.defaultProducts));
      return [...this.defaultProducts];
    }
    try { return JSON.parse(raw); } catch { return [...this.defaultProducts]; }
  },
  saveProducts(products) {
    localStorage.setItem(this.PRODUCTS_KEY, JSON.stringify(products));
  },
  getProduct(id) {
    return this.getProducts().find(p => p.id === id);
  },
  upsertProduct(product) {
    const products = this.getProducts();
    const idx = products.findIndex(p => p.id === product.id);
    if (idx >= 0) products[idx] = product;
    else products.push(product);
    this.saveProducts(products);
  },
  deleteProduct(id) {
    this.saveProducts(this.getProducts().filter(p => p.id !== id));
  },
  resetProducts() {
    localStorage.setItem(this.PRODUCTS_KEY, JSON.stringify(this.defaultProducts));
  },

  // ---- Cart ----
  getCart() {
    try { return JSON.parse(localStorage.getItem(this.CART_KEY)) || []; }
    catch { return []; }
  },
  saveCart(cart) {
    localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
  },
  clearCart() {
    localStorage.removeItem(this.CART_KEY);
  },

  // ---- Orders ----
  getOrders() {
    try { return JSON.parse(localStorage.getItem(this.ORDERS_KEY)) || []; }
    catch { return []; }
  },
  saveOrder(order) {
    const orders = this.getOrders();
    orders.unshift(order);
    localStorage.setItem(this.ORDERS_KEY, JSON.stringify(orders));
  },
  updateOrderStatus(id, status) {
    const orders = this.getOrders();
    const o = orders.find(x => x.id === id);
    if (o) { o.status = status; localStorage.setItem(this.ORDERS_KEY, JSON.stringify(orders)); }
  }
};
