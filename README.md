# Sparky 🛍️

A modern, Shopify-style **clothing store** built with plain **HTML, CSS & JavaScript** — no frameworks, no build step. It runs entirely in the browser and uses `localStorage` as a lightweight database.

## Features

**Storefront**
- 🏠 Landing page with hero, category strip, and featured products
- 🛒 Product catalog with live filtering (category, size, colour) and sorting
- 👕 Product detail pages with colour / size / quantity selection
- 🧺 Shopping cart with quantity editing and a free-shipping threshold
- 💳 Checkout flow with order confirmation (demo — no real payment)

**Admin dashboard** (`admin.html`)
- 📊 Stats: products, orders, revenue, pending orders
- ✏️ Full product management — add, edit, delete (with image, colours, sizes, stock)
- 📦 Order management — view orders and update status (Pending → Shipped → Delivered)
- ♻️ One-click reset to demo data

## Project structure

```
Sparky/
├── index.html        # Home / landing
├── shop.html         # Catalog with filters + sorting
├── product.html      # Product detail (reads ?id=)
├── cart.html         # Shopping cart
├── checkout.html     # Checkout + order confirmation
├── admin.html        # Admin dashboard
├── css/
│   └── styles.css    # All styling
└── js/
    ├── data.js       # localStorage "database" + seed products
    ├── main.js       # Shared logic (cart, nav, toasts)
    ├── shop.js       # Catalog filtering/sorting
    ├── product.js    # Product detail page
    ├── cart.js       # Cart page
    ├── checkout.js   # Checkout + order placement
    └── admin.js      # Admin dashboard
```

## Running locally

It's a static site — just open `index.html` in a browser, or serve the folder:

```bash
# Python
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying (free)

Push to GitHub, then in your repo go to **Settings → Pages**, set the source to
your branch (root), and your store goes live at
`https://<username>.github.io/Sparky/`.

## Going further (real store)

This is a front-end demo. To turn it into a production store you would:

1. **Real payments** — integrate [Stripe Checkout](https://stripe.com/docs/payments/checkout)
   via a small backend endpoint (the demo checkout in `js/checkout.js` is where
   you'd redirect to Stripe).
2. **Real database** — replace the `localStorage` calls in `js/data.js` with API
   calls to a backend (so products/orders are shared across all visitors).
3. **Admin auth** — protect `admin.html` behind a login.

## Notes

Because data lives in `localStorage`, products/cart/orders are **per-browser** —
they don't sync between devices or visitors. That's expected for a static demo
and is the natural upgrade path described above.
