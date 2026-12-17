# Univoc Pharma — Animated E-Commerce Frontend Prototype

A modern, responsive React + Vite + GSAP e-commerce storefront prototype built for **Univoc Pharma** covering skincare, personal care, and wellness collections.

## Tech Stack

- **React 19** with **Vite 6**
- **Tailwind CSS v4**
- **GSAP 3 + ScrollTrigger** (intro sequence, hero choreography, subtle floating motion, and selective scroll reveals with `prefers-reduced-motion` support)
- **React Router DOM v7** (with route-based code splitting)
- **Lucide React** icons
- **React Context API + LocalStorage / SessionStorage**

## Getting Started

```bash
npm install
npm run dev
```

To generate a production build:

```bash
npm run build
npm run preview
```

## Project Architecture

```text
src/
├── assets/
│   ├── logo/               # Official Univoc Pharma logo assets
│   └── products/           # WebP product galleries + transparent hero cutout
├── components/
│   ├── cart/               # Slide-over shopping bag drawer
│   ├── home/               # BrandIntroOverlay, HeroSection, and homepage sections A-K
│   ├── layout/             # Navbar, SearchOverlay, and Footer
│   ├── products/           # ProductCard and QuickViewModal
│   └── ui/                 # Toast notifications
├── context/
│   └── StoreContext.jsx    # Cart, wishlist, recently viewed, demo orders, and session preview
├── data/
│   ├── products.js         # Six core Univoc Pharma products and ingredient spotlight data
│   ├── categories.js       # Face Care, Body Care, and Wellness definitions
│   └── businessPlan.js     # Structured data transcribed from the 15-page Business Plan PDF
├── hooks/                  # Document title & reduced-motion hooks
├── pages/                  # Route pages (Home, Shop, ProductDetails, Cart, Checkout, BusinessPlan, etc.)
└── styles/                 # Tailwind entry and CSS color/typography custom properties
```

## Prototype Limitations & Demo Scope

- **Frontend-only prototype**: No backend API, database, real authentication, or payment gateway is connected.
- **Indicative Demo Pricing**: Product prices displayed across the catalogue are editable sample values clearly labeled as indicative demo prices.
- **Local Persistence**: Shopping bag, wishlist, recently viewed products, and demo order history persist in browser `localStorage`. The brand preloader plays automatically on every fresh page load or refresh on `/` without replaying during internal route navigation.
- **No Sensitive Storage**: Login and registration forms never store passwords in `localStorage` or transmit them over the network.
- **Business Plan & Policies**: The Business Plan page and draft policy pages (`Privacy`, `Terms`, `Shipping & Returns`) are informational previews pending company confirmation and compliance review.

## Connecting a Future Backend

1. **Catalogue API**: Replace `src/data/products.js` and `src/data/categories.js` reads with API calls or React Query hooks targeting `/api/products` and `/api/categories`.
2. **Cart & Wishlist Sync**: Update `StoreContext.jsx` actions (`addToCart`, `updateCartQuantity`, `toggleWishlist`) to sync with authenticated user cart endpoints while keeping `localStorage` as guest fallback.
3. **Authentication & Checkout**: Replace `Login.jsx`, `Register.jsx`, and `Checkout.jsx` submission handlers with token-based authentication and a PCI-compliant payment gateway SDK.
