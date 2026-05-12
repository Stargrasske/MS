# Maaike & Seba — Art Portfolio & Webshop

A bespoke art portfolio and webshop for two artists, Maaike and Seba, based in Amsterdam and Tokyo. The site allows visitors to browse and purchase original artworks and limited edition prints, with a password-protected admin panel for inventory management.

---

## Project Requirements

### Visitor-facing
- Display a catalogue of artworks with filtering by category and sorting by price/year
- Individual artwork detail pages with image zoom, metadata, edition info, and related works
- Full shopping cart — add items, adjust quantities, remove items, see live price totals
- Multi-step checkout form with client-side validation
- Order confirmation page with a unique order reference, accessible only after completing checkout
- Contact form with validation and success state
- About page with artist profiles, studio locations, and stats

### Admin
- Password-protected admin login with brute-force lockout (5 attempts → 30 s cooldown)
- Admin dashboard with inventory stats and artwork table
- Toggle artworks between available and sold — stats update live
- Session-scoped auth (cleared on tab/browser close)

---

## Tech Stack

| Layer | Library / Tool | Version |
|---|---|---|
| Framework | React | 19 |
| Build tool | Vite | 8 |
| Routing | TanStack Router v1 (file-based) | ^1.169 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | ^4.3 |
| State — cart | Zustand + `persist` → `localStorage` | ^5.0 |
| State — admin auth | Zustand + `persist` → `sessionStorage` | ^5.0 |
| State — order guard | Zustand (non-persisted, in-memory) | ^5.0 |
| Forms | React Hook Form + Zod + `@hookform/resolvers` | ^7.75 / ^4 |
| Animations | Framer Motion | ^12 |
| Icons | Lucide React | ^1.14 |
| Fonts | Google Fonts — Space Grotesk, Space Mono | — |
| Linting | ESLint 10, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | ^10 |

---

## Design Language

### Aesthetic
Cyberpunk / brutalist dark UI. Minimal, monospace-heavy, high contrast. Inspired by terminal interfaces and industrial design — sharp edges, no border-radius, deliberate use of negative space.

### Colour Palette (defined as Tailwind v4 `@theme` tokens)

| Token | Value | Use |
|---|---|---|
| `bg` | `#0a0a0a` | Page background |
| `surface` | `#111111` | Cards, inputs, raised elements |
| `surface-2` | `#1a1a1a` | Secondary surfaces |
| `border` | `#2a2a2a` | Default borders and dividers |
| `border-bright` | `#3a3a3a` | Hover/active borders |
| `text` | `#e8e8e8` | Primary text |
| `text-muted` | `#888888` | Secondary text |
| `text-dim` | `#555555` | Labels, metadata, disabled |
| `accent` | `#00e5ff` | Cyan — interactive, prices, CTA glow |
| `pink` | `#e91e8c` | Primary action colour (CTA buttons, active borders) |
| `error` | `#ff4444` | Form validation errors |
| `success` | `#44ff88` | Confirmation states |

### Typography
- **Display / body:** Space Grotesk (Google Fonts) — weights 300–700
- **Monospace / labels / prices / UI chrome:** Space Mono — used for almost all UI text to reinforce the terminal aesthetic

### Layout
- Max container width: `max-w-360` (1440 px)
- Fixed navbar: 56 px (`h-14`), `z-50`, frosted glass via `backdrop-blur-sm` and `bg-bg/90`
- Grid-gap technique: `gap-px bg-border` on the grid container + `bg-bg` on cells creates a seamless 1 px separator grid without individual borders

---

## Visual Effects & Animations

### CSS Keyframe Animations (defined in `index.css`)

| Class | Effect | Used on |
|---|---|---|
| `.flicker` | Irregular opacity drops simulating a CRT flicker (every 5 s) | Hero title on splash page |
| `.boot-bar` | Progress bar grows from 0 → 100% over 2.4 s | Boot sequence terminal on splash |
| `.fade-up` | Opacity 0→1 + translateY 16px→0 over 0.6 s | Order confirmation terminal lines (staggered via `animationDelay`) |
| `.cursor-blink` | 1 s step-end blink | Terminal cursor `_` during boot sequence |

### CSS Utility Classes

| Class | Effect |
|---|---|
| `.dot-grid` | Radial-gradient dot pattern background (28 px grid), used on admin login and order confirmation |
| `.scanlines` | Repeating linear-gradient `::after` pseudo-element overlaid on the splash hero, creating a subtle CRT scanline texture |
| `.glow-border` | Cyan `box-shadow` ring — defined but available as a utility |

### Tailwind / Framer Motion

- **Page transitions:** `AnimatePresence mode="wait"` in `__root.jsx` wraps all page content. Each route change fades and translates Y by ±6 px over 180 ms.
- **Hover transitions on artwork cards:** `group-hover:scale-105` on images (700 ms duration), border colour change on card container.
- **Boot sequence:** Timer-driven state machine in `index.jsx` — one boot line revealed every 500 ms, then a 600 ms delay before the hero content fades in.

---

## Route Structure

```
/                          Splash / boot sequence
/gallery                   Artwork grid with filter + sort
/gallery/:id               Artwork detail with zoom, metadata, related works
/about                     Artist profiles, studio info, stats
/contact                   Contact form + studio addresses
/cart                      Shopping cart
/checkout                  Checkout form (redirects to /gallery if cart empty)
/order-confirmation        Post-checkout confirmation (redirects to /gallery if accessed directly)
/admin                     Admin login
/admin/dashboard           Inventory stats + artwork table
/admin/artworks            Toggle sold/available per artwork
```

All routing is **file-based** via TanStack Router's Vite plugin. The route tree is auto-generated at `src/routeTree.gen.ts`.

---

## State Management

### Cart Store (`src/store/cart.js`)
- Persisted to `localStorage` under key `maaike-seba-cart`
- `addItem` always enforces prices from `src/data/artworks.js` — localStorage tampering cannot affect the displayed or computed total
- `total` getter recomputes from canonical source prices on every access
- Quantity capped at 99 per item

### Admin Auth Store (`src/store/admin.js`)
- Persisted to **`sessionStorage`** under key `maaike-seba-admin` — auth clears on tab/browser close
- Password read from `import.meta.env.VITE_ADMIN_PASSWORD` (see `.env.example`)
- Login returns a boolean; all auth state is server-side-inert (see security note below)

### Order Guard Store (`src/store/order.js`)
- **Non-persisted** (in-memory only)
- `pendingConfirmation` flag is set to `true` immediately before `clearCart()` is called in the checkout submit handler
- `order-confirmation.jsx` reads it once via a `useState` lazy initialiser — if `false`, redirects to `/gallery`
- Flag is intentionally never reset: the store is non-persisted so it clears on page refresh; resetting it caused a React 18 StrictMode double-mount bug

---

## Form Validation

Both forms use **React Hook Form** with **Zod** resolvers.

### Checkout (`src/routes/checkout.jsx`)
10 fields, validated on submit:

| Field | Rule |
|---|---|
| First / Last Name | Required |
| Email | Valid email format |
| Street Address | Min 5 chars |
| City, Country, Postcode | Required |
| Card Number | Exactly 16 digits (`/^\d{16}$/`) |
| Expiry | MM/YY format (`/^\d{2}\/\d{2}$/`) |
| CVV | 3–4 digits (`/^\d{3,4}$/`) |

### Contact (`src/routes/contact.jsx`)
4 fields — name, email, subject, message (min 10 chars). On success, the form is replaced by a success state with a "Send another message" link.

---

## Security Considerations

| Concern | Mitigation |
|---|---|
| Hardcoded admin password | Read from `VITE_ADMIN_PASSWORD` env var — not a bare string literal in source |
| Persistent admin session | `sessionStorage` — clears on tab close, no cross-session auth persistence |
| Price tampering via localStorage | Cart store enforces canonical prices from `artworks.js` on every `addItem` and `total` read |
| Admin brute force | 5 failed attempts triggers a 30-second client-side lockout with a 600 ms fake delay per attempt |
| Direct navigation to protected pages | `/order-confirmation` redirects to `/gallery` without `pendingConfirmation`; `/checkout` redirects if cart is empty and not mid-submit; admin sub-routes redirect to `/admin` if not authenticated |

> **Note:** `VITE_` environment variables are baked into the client bundle at build time. The admin password check is client-side only and is appropriate for a demo/portfolio context. A production system would require server-side authentication.

---

## Project Structure

```
src/
├── components/
│   ├── ArtworkCard.jsx     Gallery grid card with hover overlay + sold state
│   ├── Button.jsx          Primary/secondary button variants
│   ├── Footer.jsx          Site footer with nav links
│   ├── Input.jsx           Input + Textarea with label, error, and focus styling
│   └── Navbar.jsx          Fixed top nav with cart badge and mobile menu
├── data/
│   └── artworks.js         Static artwork catalogue (6 works, source of truth for prices)
├── hooks/
│   └── useCartHydrated.js  Returns true after first render (post-Zustand rehydration)
├── lib/
│   └── utils.js            cn() helper (clsx + tailwind-merge)
├── routes/
│   ├── __root.jsx          Root layout — Navbar, Footer, AnimatePresence wrapper
│   ├── index.jsx           Splash page — boot sequence animation
│   ├── gallery.jsx         Gallery layout
│   ├── gallery.index.jsx   Artwork grid with filter + sort controls
│   ├── gallery.$id.jsx     Artwork detail — zoom, specs, add to cart, related works
│   ├── about.jsx           About page
│   ├── contact.jsx         Contact form
│   ├── cart.jsx            Cart page
│   ├── checkout.jsx        Checkout form
│   ├── order-confirmation.jsx  Post-checkout page (guarded)
│   ├── admin.jsx           Admin layout + auth guard
│   ├── admin.index.jsx     Admin login with brute-force lockout
│   └── admin/
│       ├── dashboard.jsx   Stats + artwork inventory table
│       └── artworks.jsx    Sold/available toggle management
└── store/
    ├── cart.js             Zustand cart store (localStorage)
    ├── admin.js            Zustand admin auth store (sessionStorage)
    └── order.js            Zustand order confirmation guard (in-memory)
```

---

## Getting Started

```bash
# 1. Copy the env template and set your admin password
cp .env.example .env

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
# → http://localhost:5173

# 4. Build for production
npm run build
```

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_ADMIN_PASSWORD` | Yes | Password for the `/admin` login page |

---

## Artwork Data

Six works are defined in `src/data/artworks.js`:

| Title | Artist | Medium | Price | Status |
|---|---|---|---|---|
| Void Series I | Maaike | Oil on canvas | €2,400 | Available |
| Frequency III | Seba | Archival pigment print | €890 | Available |
| Membrane II | Maaike | Acrylic and resin on panel | €1,750 | Available |
| Signal Study 07 | Seba | Digital print on Hahnemühle | €420 | Available |
| Substrate IV | Maaike | Mixed media on linen | €3,800 | Sold |
| Grid Ghost I | Seba | Screen print | €650 | Available |

This file is the **single source of truth** for all prices. The cart store and checkout page always read prices from here, never from stored state.
