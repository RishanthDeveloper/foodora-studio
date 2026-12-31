import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Search,
  Sun,
  Moon,
  ShoppingBag,
  User,
  Menu,
  Scale,
} from 'lucide-react';
import { CITIES, useUiStore } from '../../store/uiStore';

const navLinks = [
  { to: '/discover', label: 'Discover' },
  { to: '/taste-explorer', label: 'Taste Explorer' },
  { to: '/mood', label: 'Food Mood' },
  { to: '/tracking', label: 'Track Order' },
];

export function Navbar({ cartCount = 0 }) {
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const selectedCity = useUiStore((s) => s.selectedCity);
  const setSelectedCity = useUiStore((s) => s.setSelectedCity);
  const setMobileMenuOpen = useUiStore((s) => s.setMobileMenuOpen);
  const compareIds = useUiStore((s) => s.compareIds);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 dark:border-white/10 bg-cream/90 dark:bg-dark-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand & City */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 rounded-[8px] py-1 pr-1"
          >
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[10px] bg-ink text-cream dark:bg-flame dark:text-ink font-display font-bold text-base sm:text-lg shadow-(--shadow-soft)">
              F
            </span>
            <span className="font-display text-[15px] sm:text-xl font-bold tracking-tight text-ink dark:text-dark-text whitespace-nowrap truncate">
              Foodora Studio
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 rounded-full border border-ink/10 dark:border-white/12 bg-surface dark:bg-dark-surface px-3 py-1.5 shadow-(--shadow-soft)">
            <MapPin className="h-3.5 w-3.5 text-flame-text dark:text-flame-dark shrink-0" aria-hidden="true" />
            <label htmlFor="city-selector" className="sr-only">
              Select delivery city
            </label>
            <select
              id="city-selector"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent text-xs font-medium text-ink dark:text-dark-text focus:outline-none cursor-pointer"
            >
              {CITIES.map((city) => (
                <option key={city} value={city} className="bg-surface dark:bg-dark-surface text-ink dark:text-dark-text">
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Center: Primary Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 shrink-0">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-ink text-cream dark:bg-dark-text dark:text-ink'
                    : 'text-body dark:text-dark-text hover:bg-ink/6 dark:hover:bg-white/8'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/search')}
            aria-label="Search restaurants and dishes"
            className="hidden sm:flex h-11 px-3.5 items-center justify-center gap-2 rounded-full border border-ink/10 dark:border-white/12 bg-surface dark:bg-dark-surface text-sm font-medium text-ink dark:text-dark-text hover:border-ink/25 dark:hover:border-white/25 transition"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Search</span>
          </button>

          {compareIds.length > 0 && (
            <Link
              to="/compare"
              aria-label={`Compare ${compareIds.length} restaurants`}
              className="hidden sm:inline-flex h-11 items-center gap-1.5 rounded-full border border-sage/40 bg-sage/15 px-3 text-xs font-semibold text-sage-dark dark:text-sage hover:bg-sage/25 transition"
            >
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Compare ({compareIds.length})</span>
            </Link>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="hidden sm:flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 dark:border-white/12 bg-surface dark:bg-dark-surface text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10 transition"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            to="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative flex h-11 items-center gap-1.5 rounded-full bg-flame px-3 sm:px-3.5 text-sm font-semibold text-ink hover:brightness-95 transition shadow-(--shadow-soft)"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex min-w-[20px] h-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-bold text-cream">
              {cartCount}
            </span>
          </Link>

          <Link
            to="/profile"
            aria-label="User profile and saved items"
            className="hidden sm:flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 dark:border-white/12 bg-surface dark:bg-dark-surface text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10 transition"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-ink/10 dark:border-white/12 bg-surface dark:bg-dark-surface text-ink dark:text-dark-text"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
