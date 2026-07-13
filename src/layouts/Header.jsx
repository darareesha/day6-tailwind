import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, LogIn, Sun, Moon, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import Button from '../components/Button/Button';
import { cn } from '../utils/classNames';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { label: 'Home', path: '/', end: true },
  { label: 'Products', path: '/products' },
  { label: 'About', path: '/about' },
];

export default function Header() {
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2 text-base font-bold text-text no-underline">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-rose text-lg">🧸</span>
          Toy Chest
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 sm:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium text-text-secondary no-underline transition-colors duration-150 hover:bg-muted hover:text-text',
                  isActive && 'bg-rose text-white hover:bg-rose hover:text-white'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-transparent text-text-secondary transition-colors duration-150 hover:bg-muted"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Link to={isAuthenticated ? '/dashboard' : '/login'}>
            <Button
              variant="outline"
              size="sm"
              leftIcon={isAuthenticated ? <LayoutDashboard size={14} /> : <LogIn size={14} />}
            >
              {isAuthenticated ? 'Dashboard' : 'Log in'}
            </Button>
          </Link>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary sm:hidden"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-border sm:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-3">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.end}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3.5 py-2.5 text-sm font-medium text-text-secondary no-underline transition-colors duration-150',
                      isActive && 'bg-rose text-white'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-border pt-3">
                <button
                  onClick={toggleTheme}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary"
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <Link to={isAuthenticated ? '/dashboard' : '/login'} className="flex-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    leftIcon={isAuthenticated ? <LayoutDashboard size={14} /> : <LogIn size={14} />}
                  >
                    {isAuthenticated ? 'Dashboard' : 'Log in'}
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
