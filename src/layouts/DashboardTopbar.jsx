import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import Avatar from '../components/Avatar/Avatar';
import Badge from '../components/Badge/Badge';
import { useAuth } from '../context/AuthContext';

const ROLE_VARIANT = {
  admin: 'danger',
  manager: 'warning',
  staff: 'default',
};

export default function DashboardTopbar({ user, onMenuClick }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
      <button
        onClick={onMenuClick}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary lg:hidden"
        aria-label="Open sidebar menu"
      >
        <Menu size={18} />
      </button>

      <Link to="/dashboard/profile" className="flex min-w-0 items-center gap-2.5 no-underline">
        <Avatar name={user.name} size="sm" status="online" />
        <span className="hidden min-w-0 flex-col sm:flex">
          <span className="truncate text-sm font-medium text-text">{user.name}</span>
        </span>
        <Badge variant={ROLE_VARIANT[user.role] || 'default'}>{user.role}</Badge>
      </Link>

      <button
        onClick={handleLogout}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary transition-colors duration-150 hover:bg-muted"
        aria-label="Log out"
        title="Log out"
      >
        <LogOut size={16} />
      </button>
    </header>
  );
}
