import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-surface dark:bg-dark-surface p-8 sm:p-12 shadow-(--shadow-card) border border-ink/8 dark:border-white/10">
        <span className="inline-block rounded-full bg-sage/20 px-3 py-1 text-xs font-semibold text-sage-dark dark:text-sage">
          Editorial Food Discovery · Demo Data
        </span>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-ink dark:text-dark-text">
          Discover. Crave. Experience.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted dark:text-dark-muted">
          Foodora Studio curates regional Indian kitchens, heirloom recipes, and contemporary plates across your city.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/discover"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-6 py-2.5 text-sm font-semibold text-ink hover:brightness-95 transition"
          >
            Explore Restaurants
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/taste-explorer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 dark:border-white/15 px-6 py-2.5 text-sm font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/5 transition"
          >
            Taste Explorer
          </Link>
        </div>
      </div>
    </section>
  );
}
