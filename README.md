# Toy Chest 🧸

A toy shop and admin dashboard, built to practice React Router (Day 4), then a full admin
CRUD module (Day 5), then a production-readiness pass — Tailwind, responsive layout,
charts, performance, error handling, animation, and tests (Day 6).

## Getting started

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

`npm install` now pulls in everything Day 6 added: Tailwind CSS v4, `class-variance-authority`
+ `tailwind-merge` (component variants), `recharts` (charts), `framer-motion` (animations),
and Vitest + React Testing Library (tests) — see `package.json`.

**Demo login** (required to reach `/dashboard`): any email from the Users list — e.g.
`ali.khaqan@toychest.example` — with password `toychest123`. That particular account is an
**admin**, which also unlocks Dashboard → Settings (see the Day 6 table below for why that
page is gated).

## Other scripts

```bash
npm run test       # run the Vitest suite once
npm run test:watch # run it in watch mode
npm run build       # production build (also the step that surfaces build warnings)
npm run preview     # serve the production build locally, for a final check before deploying
```

## Route map

```
/                          Home
/about                     About
/products                  Product listing — search, category, status, sort, page, limit
/products/:productId       Product details (dynamic route)
/login                     Sign in (required for /dashboard)

/dashboard                 Overview (index route) — gated by RequireAuth
/dashboard/profile         Profile form
/dashboard/settings        Store settings
/dashboard/products        Manage products — cards/table, add/edit/delete, filters
/dashboard/tasks           Manage tasks — cards/table, add/edit/delete, filters
/dashboard/analytics       Analytics (tabs: summary / by category / top rated)
/dashboard/users           Team directory — cards/table, add/edit/delete, filters
/dashboard/users/:userId   Team member details (dynamic route, suspend/reactivate)

*                          Not Found
```

## Day 4 — routing & the API layer

| Requirement | Where |
| --- | --- |
| React Router setup | `src/main.jsx` (`<BrowserRouter>`), `src/App.jsx` (`<Routes>`) |
| Shared layouts (`<Outlet />`) | `src/layouts/MainLayout.jsx` (storefront), `src/layouts/DashboardLayout.jsx` (admin) |
| Dynamic routes (`useParams`) | `ProductDetailsPage.jsx`, `UserDetailPage.jsx` |
| URL search params | `pages/public/ProductsPage.jsx` — `search`, `category`, `status`, `page`, `limit`, `sort` via `useSearchParams` |
| Outlet context | `DashboardLayout` provides `{ user, settings, updateUser, updateSettings }` |
| Navigation UX | `NavLink` active states, `components/Breadcrumbs`, per-route titles via `useDocumentTitle` |
| API service layer | `services/apiClient.js` (shared request/delay/error wrapper) |
| `useEffect` + cleanup | `hooks/useFetch.js` — every fetch runs with an `AbortController` |
| Custom hooks | `useFetch`, `useDebounce`, `useLocalStorage`, `useDocumentTitle` |

## Day 5 — the CRUD module

| Requirement | Where |
| --- | --- |
| Data model (IDs, status, priority, timestamps) | `data/products.js`, `data/users.js`, `data/tasks.js` (new entity) — every record has `id`, a `status`, a `priority`, `createdAt`, `updatedAt` |
| Validation rules | `utils/validateRecord.js` — one generic validator (required, email, min/max length, numeric, select) driven by declarative rules in `constants/catalog.js` / `constants/users.js` / `constants/tasks.js` |
| Card + table views | `components/ViewToggle`, `components/RecordsTable` — used on Products, Users, and Tasks |
| Add-record form, reusable inputs | `components/Select` (new, mirrors `Input`'s API), used alongside `Input`/`Button` in every add/edit form |
| Pre-filled edit forms | Tasks/Users: a small inner form component remounted via a changing `key` so `useForm` resets cleanly per record. Products: `react-hook-form`'s own `reset(values)` |
| Delete confirmation | `components/ConfirmModal` — one component, reused for every delete (and the Users page's suspend/reactivate) |
| react-hook-form + Controller | `pages/dashboard/ProductsPage.jsx` — the one form rebuilt this way. `Controller` is required (not `register`) because `Input`/`Select` aren't wrapped in `forwardRef` |
| `ToastContext` | `components/Toast/` (built in Day 4, reused as-is — success/error/warning/info) |
| `ThemeContext`, `AuthContext` | `context/ThemeContext.jsx`, `context/AuthContext.jsx` — see note below on why these live separately from Toast |
| `useReducer` for add/update/delete/filter | `hooks/useCrudRecords.js` — one reducer powers all three entity pages |
| localStorage persistence | Records: each service (`productService`/`userService`/`taskService`) persists via `utils/storage.js`. Filters + view-mode + settings + theme + auth session: `hooks/useLocalStorage.js` |
| Optimistic update + rollback | `useCrudRecords.js` — every add/update/delete applies to UI state immediately, then reverts (and toasts an error) if the simulated call fails. Each add/edit form has a "simulate a failed save" checkbox to demo this on demand |
| Full CRUD module | `pages/dashboard/ProductsPage.jsx`, `UsersPage.jsx`, `TasksPage.jsx` |

## Day 6 — production polish

| Requirement | Where |
| --- | --- |
| Tailwind CSS + design tokens | `vite.config.js` (`@tailwindcss/vite`), `src/index.css` (`@theme` block — every color/radius/shadow token from Day 4, now Tailwind-native; `@custom-variant dark` wires `dark:` utilities to the existing `.dark` class toggle) |
| Responsive sidebar/topbar/content/mobile menu | `layouts/DashboardSidebar.jsx` (off-canvas drawer below `lg`), `layouts/DashboardTopbar.jsx` (hamburger toggle), `layouts/Header.jsx` (storefront mobile menu) |
| Page container | `components/PageContainer/` — every dashboard page renders inside it instead of hand-rolling its own spacing |
| Consistent variants (buttons/cards/badges/inputs/tables/empty states) | Every shared component in `components/` rebuilt on `class-variance-authority` instead of CSS Modules — same props API as Day 4/5, e.g. `<Button variant="danger" size="sm">` |
| Stat cards with deltas + skeletons | `components/StatCard/`, `components/Skeleton/StatCardSkeleton.jsx` — wired into `OverviewPage` and `AnalyticsPage` |
| Search/filters/badges/row actions/pagination/responsive | Already built in Day 5 (`ProductsPage`/`UsersPage`/`TasksPage`) — Day 6 adds the no-results vs. no-data distinction (below) and confirms table overflow/mobile behavior |
| Charts | `recharts` — trend line on `OverviewPage`, category bar chart + summary stat cards on `AnalyticsPage`, sparklines inside every `StatCard` |
| `React.memo`/`useMemo`/`useCallback` — only where measurable | `components/RecordsTable` (`React.memo`) + each CRUD page's `renderRowActions`/`columns` (`useCallback`/`useMemo`) — see the comments in `ProductsPage.jsx` for what was checked with React DevTools Profiler and what was deliberately *not* memoized |
| Lazy-loaded routes + Suspense | `App.jsx` — every page is `React.lazy()`, wrapped in `<Suspense>` at both the app level and inside `DashboardLayout` (per-route fallback) |
| Route/page-level error boundaries | `components/ErrorBoundary/` — one around the whole app, one per dashboard route (keyed by pathname so navigating away and back clears a crash) |
| Skeletons/empty/no-results/unauthorized/retry states | `components/Skeleton/` (`Skeleton`, `TableSkeleton`, `CardGridSkeleton`, `StatCardSkeleton`); `components/EmptyState/` now takes a `variant` (`no-data` / `no-results` / `unauthorized`); `routes/RequireRole.jsx` renders the `unauthorized` variant in-place (gates `/dashboard/settings` to `admin`); `components/ErrorState/`'s existing `onRetry` is reused everywhere new fetches were added |
| Page/modal transitions, hover animations, micro-interactions | `framer-motion` — `Modal` (`AnimatePresence` enter/exit), `DashboardLayout`/`Header` mobile menu, `Toast`, `Dropdown`, `Accordion`, and a route-level fade/slide keyed by `location.pathname`. Plain Tailwind `transition` utilities cover hover/press states. Reduced-motion is respected globally (`index.css`) |
| Vitest + RTL tests | `src/test/setup.js` + test files next to what they cover: `utils/validators.test.js`, `utils/validateRecord.test.js`, `hooks/useDebounce.test.js`, `components/Button/Button.test.jsx`, `components/Badge/Badge.test.jsx`, `components/EmptyState/EmptyState.test.jsx`, `components/RecordsTable/RecordsTable.test.jsx` |
| Production build + deploy prep | `vercel.json` (SPA rewrite) and `public/_redirects` (Netlify equivalent) — either works with zero extra config since this is a plain Vite build (`dist/`) |


## Project structure

```
src/
├── components/      Button, Input, Select, Card, Badge, Avatar, Loader, Skeleton
│                     (+StatCardSkeleton/TableSkeleton/CardGridSkeleton), EmptyState,
│                     ErrorState, ErrorBoundary, Modal, ConfirmModal, Tabs, Accordion,
│                     Dropdown, Toast, Breadcrumbs, Pagination, ViewToggle, RecordsTable,
│                     StatCard, PageContainer
│                     — every component here is Tailwind + class-variance-authority now;
│                       no CSS Modules remain (see src/index.css for the design tokens)
├── context/          ThemeContext, AuthContext
├── layouts/          MainLayout/Header/Footer (storefront, with a mobile menu),
│                     DashboardLayout/Sidebar/Topbar (admin, off-canvas on mobile,
│                     + per-route Suspense/ErrorBoundary/page-transition)
├── routes/           RequireAuth, RequireRole
├── pages/
│   ├── public/       Home, About, Products, ProductDetails, NotFound
│   ├── dashboard/     Overview, Profile, Settings, Products, Tasks, Analytics, Users, UserDetail
│   └── LoginPage.jsx
│                     — all lazy-loaded via React.lazy() in App.jsx
├── hooks/            useFetch, useCrudRecords, useDebounce, useLocalStorage,
│                     useDocumentTitle, useForm, useToggle, useToast
├── services/         apiClient, productService, userService, taskService,
│                     analyticsService (now also returns deltas/trend), authService
├── data/             seed arrays for products, users, and tasks
├── test/             setup.js (Vitest + jest-dom)
├── utils/            classNames (clsx + tailwind-merge), validators, validateRecord,
│                     storage, currency
└── constants/        catalog (products), users, tasks, priority, dashboardNav
```

## Notes

- All "backend" calls are mocked through `apiClient.js` (delay + `AbortSignal` support +
  centralized error normalization) — no real network requests, works fully offline.
- Prices display in PKR on the storefront and in whatever currency is chosen in
  Dashboard → Settings (`utils/currency.js`); the underlying numbers are stored in USD and
  converted at display time using an approximate, hand-set exchange rate.
- Dark mode is a single `.dark` class toggled on `<html>` via `ThemeContext`, shared across
  every component that reads it — Tailwind's `dark:` utilities key off the same class via
  `@custom-variant dark` in `index.css`.
- **Deploying**: `npm run build` outputs a static `dist/` folder — deployable to Vercel,
  Netlify, GitHub Pages, or any static host. Because this app uses `BrowserRouter` (not hash
  routing), the host needs an SPA fallback rule or deep links (e.g. `/dashboard/products`)
  will 404 on a hard refresh — `vercel.json` and `public/_redirects` in this repo cover
  Vercel and Netlify respectively; other hosts need their own equivalent.
- **Lighthouse**: run it against the *deployed* URL (not `localhost`) for realistic network
  conditions, both mobile and desktop profiles. Re-run it after confirming the lazy-loaded
  routes are producing separate chunks (check the Network tab or `vite build`'s output) —
  that's the single biggest lever this app has for the performance score.
