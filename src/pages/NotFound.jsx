import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
        404 · Page not found
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-ink dark:text-dark-text">
        This table isn’t set yet
      </h1>
      <p className="mt-3 text-base text-muted dark:text-dark-muted">
        The page you’re looking for may have moved or doesn’t exist.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-6 py-2.5 text-sm font-semibold text-ink hover:brightness-95 transition"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          to="/discover"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 dark:border-white/15 px-6 py-2.5 text-sm font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/5 transition"
        >
          Discover Kitchens
        </Link>
      </div>
    </section>
  );
}
