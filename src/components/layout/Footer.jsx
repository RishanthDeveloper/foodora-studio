import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-16 border-t border-ink/10 dark:border-white/10 bg-surface dark:bg-dark-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-cream dark:bg-flame dark:text-ink font-display font-bold text-lg">
                F
              </span>
              <span className="font-display text-xl font-bold text-ink dark:text-dark-text">
                Foodora Studio
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted dark:text-dark-muted">
              Discover. Crave. Experience. An editorial restaurant discovery and curated food-ordering showcase across Tamil Nadu.
            </p>
            <p className="mt-3 inline-block rounded-full bg-cream dark:bg-dark-elevated px-3 py-1 text-xs font-medium text-muted dark:text-dark-muted border border-ink/8 dark:border-white/10">
              Frontend Portfolio Demo — Ratings, delivery times, prices &amp; offers are sample data.
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink dark:text-dark-text">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/discover" className="text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition">
                  Discover Restaurants
                </Link>
              </li>
              <li>
                <Link to="/taste-explorer" className="text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition">
                  Taste Explorer
                </Link>
              </li>
              <li>
                <Link to="/mood" className="text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition">
                  Food Mood Selector
                </Link>
              </li>
              <li>
                <Link to="/compare" className="text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition">
                  Compare Kitchens
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink dark:text-dark-text">
              Orders &amp; Account
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/search" className="text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition">
                  Smart Search
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition">
                  Your Cart
                </Link>
              </li>
              <li>
                <Link to="/tracking" className="text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition">
                  Saved &amp; Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-ink/8 dark:border-white/10 pt-6 text-xs text-muted dark:text-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} Foodora Studio. Built by Rishanth P.</p>
          <p>No real payments or accounts. Local storage persistence only.</p>
        </div>
      </div>
    </footer>
  );
}
