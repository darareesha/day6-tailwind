import { Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import DashboardSidebar from './DashboardSidebar';
import DashboardTopbar from './DashboardTopbar';
import ErrorBoundary from '../components/ErrorBoundary/ErrorBoundary';
import PageContainer from '../components/PageContainer/PageContainer';
import Skeleton from '../components/Skeleton/Skeleton';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../context/AuthContext';

const DEFAULT_SETTINGS = {
  storeName: 'Toy Chest',
  currency: 'PKR',
  itemsPerPage: 12,
  emailNotifications: true,
};

function RouteFallback() {
  return (
    <PageContainer>
      <Skeleton className="h-8 w-48" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} variant="rect" className="h-24" />
        ))}
      </div>
      <Skeleton variant="rect" className="h-64" />
    </PageContainer>
  );
}

export default function DashboardLayout() {
  const { user, updateProfile } = useAuth();
  const [settings, setSettings] = useLocalStorage('toy-chest-dashboard-settings', DEFAULT_SETTINGS);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [location.pathname]);

  function updateSettings(patch) {
    setSettings((prev) => ({ ...prev, ...patch }));
  }

  return (
    <div className="flex min-h-screen bg-page">
      <DashboardSidebar isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar user={user} onMenuClick={() => setIsMobileNavOpen(true)} />

        <main className="min-w-0 flex-1">
          <ErrorBoundary key={location.pathname}>
            <Suspense fallback={<RouteFallback />}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                >
                  <Outlet context={{ user, settings, updateUser: updateProfile, updateSettings }} />
                </motion.div>
              </AnimatePresence>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
