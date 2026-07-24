# Miss Viora

![Miss Viora](https://img.shields.io/badge/Miss%20Viora-Premium%20Clothing-863bff)
![React](https://img.shields.io/badge/React-19.2.7-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.2-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8.1.1-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3.2-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-863bff)

> **Miss Viora** — a production-ready, full-featured e-commerce frontend for a modern clothing store. Built with React, TypeScript, and Vite, it delivers a polished shopping experience for customers and a powerful admin dashboard for store operators.

---

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Build](#build)
- [Deployment](#deployment)
- [SEO](#seo)
- [Performance Optimizations](#performance-optimizations)
- [Project Structure](#project-structure)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Overview

Miss Viora is a complete React + TypeScript + Vite frontend for a clothing store. It includes a customer-facing storefront — with product browsing, search, filtering, cart management, and checkout — as well as a secure admin panel for managing products, categories, and orders.

The application is designed for production: it features code splitting, lazy loading, React Query for server-state management, Zustand for client-state persistence, form validation with Zod, comprehensive SEO support, and a responsive, accessible UI.

---

## Screenshots

> Screenshots will be added here. Replace the placeholders below with actual images.

| Storefront — Home | Storefront — Products |
| --- | --- |
| ![Home](./docs/screenshots/home.png) | ![Products](./docs/screenshots/products.png) |

| Storefront — Product Details | Storefront — Cart |
| --- | --- |
| ![Product Details](./docs/screenshots/product-details.png) | ![Cart](./docs/screenshots/cart.png) |

| Storefront — Checkout | Admin — Dashboard |
| --- | --- |
| ![Checkout](./docs/screenshots/checkout.png) | ![Admin Dashboard](./docs/screenshots/admin-dashboard.png) |

| Admin — Products | Admin — Orders |
| --- | --- |
| ![Admin Products](./docs/screenshots/admin-products.png) | ![Admin Orders](./docs/screenshots/admin-orders.png) |

---

## Features

### Customer Storefront

- **Product browsing** — browse products by category with pagination
- **Search & filtering** — search by name, filter by category, sort by price, title, or date
- **Product details** — view product images, description, sizes, colors, and pricing (including discounts)
- **Shopping cart** — add items with size/color selection, adjust quantities, remove items
- **Checkout** — complete order form with client-side validation (name, phone, address, notes)
- **Order confirmation** — success page after a completed checkout
- **Responsive design** — fully responsive across mobile, tablet, and desktop

### Admin Panel

- **Authentication** — secure login with token-based auth (persisted in localStorage)
- **Protected routes** — admin routes are guarded; unauthenticated users are redirected to login
- **Dashboard** — overview of store metrics
- **Product management** — list, view, and manage products
- **Category management** — organize products into categories
- **Order management** — view orders, inspect order details, and update order status

### Core Capabilities

- **State management** — Zustand for client state (cart, auth) with persistence
- **Server state** — React Query for data fetching, caching, and mutations
- **Form handling** — React Hook Form + Zod for type-safe validation
- **SEO** — dynamic meta tags, Open Graph, Twitter Cards, canonical URLs, and robots directives
- **Error handling** — React Error Boundaries and route-level error elements
- **Code splitting** — lazy-loaded routes with Suspense fallbacks
- **PWA support** — web app manifest, icons, and installability

---

## Tech Stack

| Category | Technology |
| --- | --- |
| **Framework** | [React](https://react.dev) 19 |
| **Language** | [TypeScript](https://www.typescriptlang.org) 6 |
| **Build Tool** | [Vite](https://vite.dev) 8 |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) 4 |
| **Routing** | [React Router](https://reactrouter.com) 7 |
| **HTTP Client** | [Axios](https://axios-http.com) 1 |
| **Server State** | [@tanstack/react-query](https://tanstack.com/query) 5 |
| **Client State** | [Zustand](https://zustand-demo.pmnd.rs) 5 |
| **Forms** | [React Hook Form](https://react-hook-form.com) 7 |
| **Validation** | [Zod](https://zod.dev) 4 |
| **SEO** | [react-helmet-async](https://github.com/nfl/react-helmet-async) 3 |
| **Notifications** | [react-hot-toast](https://react-hot-toast.com) 2 |
| **Icons** | [Lucide React](https://lucide.dev) 1 |
| **Linting** | [ESLint](https://eslint.org) 10 |

---

## Folder Structure

```
miss-viora/
├── public/                     # Static assets served as-is
│   ├── icons/                  # Favicon and PWA icons
│   ├── manifest.json           # PWA manifest
│   ├── robots.txt              # Search engine directives
│   ├── sitemap.xml             # Sitemap
│   └── og-image.svg            # Open Graph image
├── src/
│   ├── api/                    # API layer (placeholder)
│   ├── assets/                 # Images and static media
│   ├── components/             # Shared UI components
│   ├── constants/              # App-wide constants
│   ├── features/               # Feature-based modules
│   │   ├── admin/              # Admin panel features
│   │   └── store/              # Customer storefront features
│   ├── hooks/                  # Custom React hooks
│   ├── layouts/                # Page layouts (Store, Admin)
│   ├── lib/                    # Libraries (axios, env, react-query)
│   ├── pages/                  # Top-level pages (404, error)
│   ├── routes/                 # Routing configuration
│   ├── services/               # Service layer (placeholder)
│   ├── shared/                 # Shared components, hooks, types, utils
│   ├── store/                  # Zustand stores (cart, auth)
│   ├── types/                  # Global TypeScript types
│   └── utils/                  # Utility functions
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

---

## Installation

### Prerequisites

- **Node.js** 18+ (LTS)
- **npm** 10+ (or [yarn](https://yarnpkg.com) / [pnpm](https://pnpm.io))

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/miss-viora.git
   cd miss-viora
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy the example file and configure your API endpoint:

   ```bash
   cp .env.example .env
   ```

   Then edit `.env` to point to your backend API.

4. **Start the development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`.

---

## Environment Variables

Create a `.env` file in the project root. See `.env.example` for reference.

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_URL` | The base URL of the backend API | `http://localhost:5000/api/v1` |

> **Note:** All environment variables must be prefixed with `VITE_` to be exposed to the client-side code by Vite.

### `.env.example`

```env
# Backend API base URL
VITE_API_URL=http://localhost:5000/api/v1
```

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production-ready bundle (`tsc -b && vite build`) |
| `npm run lint` | Run ESLint on the entire codebase |
| `npm run preview` | Preview the production build locally |

---

## Build

To create an optimized production build:

```bash
npm run build
```

This runs TypeScript type-checking (`tsc -b`) followed by Vite's production build. The output is written to the `dist/` directory, ready for deployment.

Key build features:

- **Manual chunking** — dependencies are split into logical chunks (`react`, `react-query`, `forms`, `icons`, `ui`, `vendor`) to optimize loading and caching.
- **Tree shaking** — unused code is automatically removed.
- **Minification** — production code is minified and compressed.

---

## Deployment

Miss Viora is a static frontend application that can be deployed to any static hosting provider.

### Recommended Providers

| Provider | Notes |
| --- | --- |
| [Vercel](https://vercel.com) | Zero-config deployment with automatic builds from Git |
| [Netlify](https://netlify.com) | Drag-and-drop or Git-based deployment |
| [Cloudflare Pages](https://pages.cloudflare.com) | Global CDN with instant cache invalidation |
| [GitHub Pages](https://pages.github.com) | Free hosting for static sites |

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages

1. Add your domain to `vite.config.ts`:

   ```ts
   export default defineConfig({
     base: 'https://yourusername.github.io/miss-viora/',
     // ...
   })
   ```

2. Build and deploy:

   ```bash
   npm run build
   npx gh-pages -d dist
   ```

---

## SEO

Miss Viora includes comprehensive SEO support out of the box:

- **Dynamic page titles** — each page sets a unique, descriptive title (e.g., `Products | Miss Viora`).
- **Meta descriptions** — default and per-page descriptions for search results.
- **Open Graph tags** — `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, and `og:site_name` for rich social sharing.
- **Twitter Cards** — `summary_large_image` cards for Twitter/X.
- **Canonical URLs** — prevents duplicate content issues.
- **Robots directives** — `index, follow` by default; `noindex, nofollow` available per page.
- **Sitemap** — `public/sitemap.xml` lists all key routes with priorities and change frequencies.
- **robots.txt** — search engine crawling directives with sitemap reference.
- **PWA manifest** — installable web app with name, icons, theme color, and display mode.
- **Favicons & icons** — multi-resolution favicons and Apple touch icons.

All SEO is managed through a centralized `<Seo />` component powered by `react-helmet-async`, making it easy to customize metadata per page.

---

## Performance Optimizations

| Optimization | Description |
| --- | --- |
| **Code splitting** | Routes are lazy-loaded with `React.lazy` and `Suspense`, reducing initial bundle size. |
| **Manual chunking** | Vite `rollupOptions` splits vendor dependencies into logical chunks (`react`, `react-query`, `forms`, `icons`, `ui`, `vendor`) for optimal caching. |
| **React Query caching** | Server data is cached with a 60-second stale time; `refetchOnWindowFocus` is disabled to prevent unnecessary refetches. |
| **Zustand persistence** | Cart and auth state persist across page reloads via localStorage, eliminating redundant re-fetching. |
| **Debounced search** | Search input is debounced (500ms) to reduce API calls during typing. |
| **Error boundaries** | Isolated error boundaries prevent full-page crashes and enable graceful recovery. |
| **Image optimization** | SVG-based icons and assets minimize payload; placeholder images for missing product photos. |
| **Bundle analysis** | `chunkSizeWarningLimit` is set to 700 KB to monitor bundle size during builds. |

---

## Project Structure

The application follows a **feature-based architecture** with clear separation of concerns:

```
src/
├── App.tsx                     # Root component — providers and router
├── main.tsx                    # Entry point — renders the app
├── api/                        # API layer
├── assets/                     # Static images and media
├── components/                 # Reusable UI components (Seo, ErrorBoundary, etc.)
├── constants/                  # App-wide constants
├── features/                   # Feature modules (the core of the app)
│   ├── admin/                  # Admin panel
│   │   ├── auth/               # Login, auth types, hooks
│   │   ├── categories/         # Category management
│   │   ├── dashboard/          # Admin dashboard
│   │   ├── orders/             # Order management (list, details, status updates)
│   │   └── products/           # Product management
│   └── store/                  # Customer storefront
│       ├── cart/               # Shopping cart (state, types, components)
│       ├── categories/         # Category browsing
│       ├── checkout/           # Checkout flow (form, schema, API, success page)
│       ├── home/               # Home page
│       ├── product-details/    # Product detail page
│       └── products/           # Product listing (search, filter, sort, pagination)
├── hooks/                      # Custom hooks (e.g., useDebounce)
├── layouts/                    # Page layouts (StoreLayout, AdminLayout)
├── lib/                        # Library setup (axios, env, react-query provider)
├── pages/                      # Top-level pages (NotFound, Error)
├── routes/                     # Routing (constants, lazy pages, router config)
├── services/                   # Service layer
├── shared/                     # Shared utilities, components, hooks, types
├── store/                      # Zustand stores (auth, cart)
├── types/                      # Global TypeScript types
└── utils/                      # Utility functions (e.g., formatCurrency)
```

### Architecture Overview

- **Routing** — `react-router-dom` v7 with a centralized router configuration. Public store routes use `StoreLayout`; admin routes are wrapped in `ProtectedRoute` and use `AdminLayout`.
- **State management** — Zustand manages client state (cart items, auth token) with localStorage persistence. React Query manages server state (products, orders, categories) with caching and automatic refetching.
- **Data fetching** — Axios instance with request/response interceptors handles authentication (Bearer token) and centralized error handling.
- **Forms** — React Hook Form with Zod resolvers provides type-safe, validated forms (login, checkout).
- **Error handling** — A top-level `ErrorBoundary` catches render errors; route-level `errorElement` handles runtime errors with a user-friendly error page.

---

## Future Improvements

- [ ] **Product reviews & ratings** — allow customers to review products
- [ ] **Wishlist** — save products for later
- [ ] **User accounts** — customer registration, login, and order history
- [ ] **Search with autocomplete** — real-time suggestions as the user types
- [ ] **Dark mode** — toggle between light and dark themes
- [ ] **Internationalization (i18n)** — multi-language support
- [ ] **Image optimization** — integrate an image CDN (e.g., Cloudinary, Imgix) for responsive, optimized images
- [ ] **Unit & integration tests** — add Vitest + React Testing Library test suite
- [ ] **E2E tests** — add Cypress or Playwright for end-to-end testing
- [ ] **CI/CD pipeline** — automated testing, linting, and deployment on push
- [ ] **Accessibility audits** — run axe-core and improve WCAG compliance
- [ ] **Progressive Web App** — full offline support with service workers

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## Acknowledgements

- [React](https://react.dev) — the UI library
- [Vite](https://vite.dev) — the build tool
- [Tailwind CSS](https://tailwindcss.com) — the styling framework
- [Lucide](https://lucide.dev) — the icon library
- [Vite.js](https://vitejs.dev) — for the excellent development experience

---

*Built with ❤️ by the Miss Viora team.*
