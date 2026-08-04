# ELEONORA — Luxury Fashion E-commerce Frontend

React + Vite. Editorial design (Ivory / Champagne / Obsidian), fully
responsive, code-split by route, ready for a backend to be plugged in
without touching the UI.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Add your product photos

Drop real photos into the matching folder — filenames must match what's
in `src/data/products.js`:

```
src/assets/images/products/signature-dresses/
src/assets/images/products/menswear/
src/assets/images/products/daily-essentials/
src/assets/images/products/women/   (reserved for future lines)
src/assets/images/products/men/
src/assets/images/products/shoes/
src/assets/images/products/bags/
src/assets/images/products/accessories/
```

Hero media → `src/assets/images/hero/`. Vite's image optimizer plugin
(`vite-plugin-image-optimizer`) compresses everything automatically at
build time — nothing to configure per image.

## Add or edit products

Edit `src/data/products.js` — one object per product, `image` is just
the filename inside its category folder. That's the only file you need
to touch until a backend exists.

## Connect a backend later

Every page reads product data through `src/services/productService.js`
— never straight from `src/data/products.js`. Auth, checkout, and
profile calls already go through `authService.js`, `orderService.js`,
and `userService.js` (currently stubs that throw a clear "not connected
yet" error). To go live:

1. Set `VITE_API_BASE_URL` in a `.env` file (see `.env.example`).
2. Replace the body of each function in `src/services/*.js` with a
   real `fetch()` call to your API.
3. Nothing in `src/pages` or `src/components` needs to change.

## Admin Panel

Visit `/admin/login` (also linked quietly in the footer). Demo-only password
is set in `src/utils/constants.js` (`ADMIN_DEMO_PASSWORD`) — **this is not
real authentication**, just a speed bump while you build; replace it with
real auth via `src/services/authService.js` before going live.

- **Dashboard** — product counts by category (Orders/Users show "backend needed" until those services are connected)
- **Products** — add / edit / delete. Since there's no backend yet, changes are stored in a
  localStorage overlay on top of `src/data/products.js` (see the comment block
  at the top of `src/services/productService.js`) — fully working today, and
  the only thing that changes once a real API exists is that file.
- **Orders / Users** — placeholders explaining exactly which service file to wire up next.

## What's built vs. what's a stub

| Area | Status |
|---|---|
| Home, Shop, Product, Cart, Wishlist | Fully working (client-side, localStorage) |
| Search, filter, sort, pagination | Fully working |
| Fit Guide, Atelier Diaries, About/Heritage | Fully working (static content) |
| Admin Dashboard, Products (CRUD) | Fully working (localStorage overlay, no backend needed) |
| Login, Register, Profile, Checkout | UI complete, calls a stub service that throws until a backend exists |
| Admin Orders, Users | UI shell only — needs `orderService.js` / `authService.js` + `userService.js` connected |

## Project structure

```
src/
  assets/images/     product & brand photos (see above)
  components/        Navbar, Footer, ProductCard, Filters, Modal, …
  context/            CartContext, WishlistContext (localStorage-backed)
  data/               products, categories, colors, sizes, countries
  hooks/              useReveal (scroll-in animation)
  pages/              one file per route
  services/           the seam between UI and backend (see above)
  styles/             design tokens + global styles
  App.jsx             route table (lazy-loaded per page)
  main.jsx            providers + router root
```

## Tech notes

- **Routing:** `react-router-dom`, one lazy chunk per page via
  `React.lazy` + `Suspense` — nothing downloads until visited.
- **Animation:** `framer-motion` for entrances, native `IntersectionObserver`
  (`useReveal`) for scroll-triggered reveals, no extra dependency for that part.
- **Images:** `vite-plugin-image-optimizer` compresses at build; product
  photos are resolved via `new URL(..., import.meta.url)` so adding a file
  is the only step needed.
- **State:** Cart and Wishlist live in React Context + localStorage — no
  external state library needed at this scale.
