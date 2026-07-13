import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Sun, Moon } from 'lucide-react';

import { dashboardNavSections } from '../constants/dashboardNav';
import { cn } from '../utils/classNames';
import { useTheme } from '../context/ThemeContext';

export default function DashboardSidebar({ isOpen, onClose }) {
  const { isDark, setIsDark } = useTheme();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 z-30 bg-gray-900/40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex h-screen w-60 shrink-0 flex-col border-r border-border bg-surface transition-transform duration-200 ease-out',
          'lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center gap-2.5 px-5 pb-4 pt-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose text-lg">🧸</div>
          <div>
            <p className="text-sm font-semibold text-text">Toy Chest</p>
            <p className="text-xs text-text-muted">Admin Dashboard</p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 pb-4 pt-2">
          {dashboardNavSections.map((section, index) => (
            <div key={section.title ?? `section-${index}`}>
              {section.title && (
                <p className="mb-1.5 px-2 text-[0.6875rem] font-semibold uppercase tracking-wide text-text-muted">
                  {section.title}
                </p>
              )}
              <div className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/dashboard'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-text-secondary no-underline transition-colors duration-150 hover:bg-muted',
                        isActive && 'bg-rose font-medium text-white hover:bg-rose'
                      )
                    }
                  >
                    {item.icon && <span aria-hidden="true">{item.icon}</span>}
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-3 border-t border-border p-4">
          <Link to="/" className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-text-secondary no-underline hover:text-rose-dark">
            <ArrowLeft size={14} />
            Back to store
          </Link>

          <div className="flex overflow-hidden rounded-lg border border-border text-xs">
            <button
              onClick={() => setIsDark(false)}
              className={cn(
                'flex flex-1 items-center justify-center gap-1 border-none bg-transparent px-2.5 py-1.5 text-text-secondary transition-colors duration-150 hover:bg-muted',
                !isDark && 'bg-rose text-white hover:bg-rose'
              )}
            >
              <Sun size={13} /> Light
            </button>
            <button
              onClick={() => setIsDark(true)}
              className={cn(
                'flex flex-1 items-center justify-center gap-1 border-none bg-transparent px-2.5 py-1.5 text-text-secondary transition-colors duration-150 hover:bg-muted',
                isDark && 'bg-rose text-white hover:bg-rose'
              )}
            >
              <Moon size={13} /> Dark
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
