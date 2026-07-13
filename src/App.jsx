import { lazy, Suspense, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import RequireAuth from './routes/RequireAuth';
import RequireRole from './routes/RequireRole';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import Loader from './components/Loader/Loader';
import SplashScreen from './components/SplashScreen/SplashScreen';

const HomePage = lazy(() => import('./pages/public/HomePage'));
const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const ProductsPage = lazy(() => import('./pages/public/ProductsPage'));
const ProductDetailsPage = lazy(() => import('./pages/public/ProductDetailsPage'));
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));

const OverviewPage = lazy(() => import('./pages/dashboard/OverviewPage'));
const DashboardProfilePage = lazy(() => import('./pages/dashboard/ProfilePage'));
const SettingsPage = lazy(() => import('./pages/dashboard/SettingsPage'));
const DashboardProductsPage = lazy(() => import('./pages/dashboard/ProductsPage'));
const TasksPage = lazy(() => import('./pages/dashboard/TasksPage'));
const AnalyticsPage = lazy(() => import('./pages/dashboard/AnalyticsPage'));
const UsersPage = lazy(() => import('./pages/dashboard/UsersPage'));
const UserDetailPage = lazy(() => import('./pages/dashboard/UserDetailPage'));

function FullPageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader size="lg" label="Loading..." />
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ErrorBoundary> 
      <Suspense fallback={<FullPageFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:productId" element={<ProductDetailsPage />} />
          </Route>

          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <DashboardLayout />
              </RequireAuth>
            }
          >
            <Route index element={<OverviewPage />} />
            <Route path="profile" element={<DashboardProfilePage />} />
            <Route
              path="settings"
              element={
                <RequireRole allow={['admin']}>
                  <SettingsPage />
                </RequireRole>
              }
            />
            <Route path="products" element={<DashboardProductsPage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="users/:userId" element={<UserDetailPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      <AnimatePresence>
        {showSplash && <SplashScreen key="splash" onFinish={() => setShowSplash(false)} />}
      </AnimatePresence>
    </ErrorBoundary>
  );
}