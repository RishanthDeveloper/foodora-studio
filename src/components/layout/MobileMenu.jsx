import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, MapPin, User, Scale, Sun, Moon } from 'lucide-react';
import { CITIES, useUiStore } from '../../store/uiStore';

const mobileLinks = [
  { to: '/', label: 'Home' },
  { to: '/discover', label: 'Discover Restaurants' },
  { to: '/taste-explorer', label: 'Taste Explorer' },
  { to: '/mood', label: 'Food Mood Selector' },
  { to: '/search', label: 'Smart Search' },
  { to: '/compare', label: 'Compare Restaurants' },
  { to: '/cart', label: 'Cart' },
  { to: '/tracking', label: 'Track Order' },
  { to: '/profile', label: 'Profile & Saved' },
];

export function MobileMenu() {
  const isOpen = useUiStore((s) => s.isMobileMenuOpen);
  const setOpen = useUiStore((s) => s.setMobileMenuOpen);
  const selectedCity = useUiStore((s) => s.selectedCity);
  const setSelectedCity = useUiStore((s) => s.setSelectedCity);
  const compareIds = useUiStore((s) => s.compareIds);
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-ink/55 backdrop-blur-xs"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-cream dark:bg-dark-bg p-5 shadow-(--shadow-float) border-l border-ink/10 dark:border-white/10 overflow-y-auto">
        <div className="flex items-center justify-between border-b border-ink/10 dark:border-white/10 pb-4">
          <span className="font-display text-lg font-bold text-ink dark:text-dark-text">
            Foodora Studio
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-surface dark:bg-dark-surface text-ink dark:text-dark-text border border-ink/10 dark:border-white/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-[14px] bg-surface dark:bg-dark-surface p-3 border border-ink/10 dark:border-white/10">
          <MapPin className="h-4 w-4 text-flame-text dark:text-flame-dark shrink-0" aria-hidden="true" />
          <label htmlFor="mobile-city-selector" className="sr-only">
            Select delivery city
          </label>
          <select
            id="mobile-city-selector"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-ink dark:text-dark-text focus:outline-none"
          >
            {CITIES.map((city) => (
              <option key={city} value={city} className="bg-surface dark:bg-dark-surface">
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 rounded-[14px] bg-surface dark:bg-dark-surface p-3 border border-ink/10 dark:border-white/10">
          <span className="text-sm font-medium text-ink dark:text-dark-text">Appearance</span>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-ink/12 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10 transition"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                Light mode
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                Dark mode
              </>
            )}
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-4 flex flex-col gap-1">
          {mobileLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="flex min-h-[44px] items-center justify-between rounded-[12px] px-3.5 py-2.5 text-base font-medium text-ink dark:text-dark-text hover:bg-ink/6 dark:hover:bg-white/8 transition"
            >
              <span>{item.label}</span>
              {item.to === '/compare' && compareIds.length > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sage/20 px-2 py-0.5 text-xs font-semibold text-sage-dark dark:text-sage">
                  <Scale className="h-3 w-3" aria-hidden="true" />
                  {compareIds.length}
                </span>
              )}
              {item.to === '/profile' && (
                <User className="h-4 w-4 text-muted dark:text-dark-muted" aria-hidden="true" />
              )}
            </Link>
          ))}
        </nav>

        <p className="mt-auto pt-6 text-xs text-muted dark:text-dark-muted">
          Demo data only. All restaurants, ratings, delivery times and offers are sample entries.
        </p>
      </div>
    </div>
  );
}
