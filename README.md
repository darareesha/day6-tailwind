# Toy Chest 🧸

A toy shop and admin dashboard, built to practice React Router (Day 4), then a full admin
CRUD module (Day 5), practiced Tailwind, responsive layout,
charts, performance, error handling, animation and tests (Day 6).Some changes were made on the interface adding a splash screen.

**Demo login** (required to reach `/dashboard`): any email from the Users list — e.g.
`ali.khaqan@toychest.example` — with password `toychest123`. That particular account is an
**admin**, which also unlocks Dashboard → Settings. 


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

  routes are producing separate chunks (check the Network tab or `vite build`'s output) —
  that's the single biggest lever this app has for the performance score.
