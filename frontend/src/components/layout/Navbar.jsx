import { Link, NavLink } from 'react-router-dom';
import { Bell, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../store/authStore.js';

const navItems = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Interview', path: '/interview' },
  { label: 'Results', path: '/results' },
  { label: 'Profile', path: '/profile' }
];

const Navbar = () => {
  const logout = useAuthStore((state) => state.logout);

  return (
    <header className="w-full border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/dashboard" className="flex items-center gap-2 text-lg font-semibold text-slate-100">
          <Sparkles className="h-6 w-6 text-brand-400" />
          MockInterview Pro
        </Link>
        <nav className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${
                  isActive ? 'bg-brand-500/15 text-brand-200' : 'text-slate-400 hover:text-slate-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="rounded-full bg-slate-800/80 p-2 text-slate-300 transition hover:bg-slate-700/90">
            <Bell className="h-5 w-5" />
          </button>
          <button
            onClick={logout}
            className="rounded-full bg-brand-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-brand-400"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
