import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <p className="text-[0.8125rem] text-text-muted">🧸 Toy Chest — a toy shop built to practice React Router.</p>
        <nav className="flex gap-4">
          <Link to="/" className="text-[0.8125rem] text-text-secondary no-underline hover:text-rose-dark hover:underline">
            Home
          </Link>
          <Link to="/products" className="text-[0.8125rem] text-text-secondary no-underline hover:text-rose-dark hover:underline">
            Products
          </Link>
          <Link to="/about" className="text-[0.8125rem] text-text-secondary no-underline hover:text-rose-dark hover:underline">
            About
          </Link>
          <Link to="/dashboard" className="text-[0.8125rem] text-text-secondary no-underline hover:text-rose-dark hover:underline">
            Dashboard
          </Link>
        </nav>
      </div>
    </footer>
  );
}
