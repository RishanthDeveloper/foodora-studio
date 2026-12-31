import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, X, Clock, Trash2 } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { DISHES } from '../data/dishes';
import { useUserStore } from '../store/userStore';
import { RestaurantCard } from '../components/restaurant/RestaurantCard';
import { DishCard } from '../components/food/DishCard';

const ALL_CUISINES = Array.from(
  new Set(RESTAURANTS.flatMap((r) => r.cuisines))
).sort();

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [inputValue, setInputValue] = useState(initialQ);

  const recentSearches = useUserStore((s) => s.recentSearches);
  const addRecentSearch = useUserStore((s) => s.addRecentSearch);
  const clearRecentSearches = useUserStore((s) => s.clearRecentSearches);

  const query = inputValue.trim().toLowerCase();

  const handleSearchChange = (value) => {
    setInputValue(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value.trim());
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addRecentSearch(inputValue.trim());
    }
  };

  const applyTerm = (term) => {
    handleSearchChange(term);
    addRecentSearch(term);
  };

  const suggestions = useMemo(() => {
    if (!query || query.length < 2) return [];
    const dishMatches = DISHES.filter((d) => d.name.toLowerCase().includes(query))
      .slice(0, 4)
      .map((d) => d.name);
    const restMatches = RESTAURANTS.filter((r) => r.name.toLowerCase().includes(query))
      .slice(0, 3)
      .map((r) => r.name);
    return Array.from(new Set([...restMatches, ...dishMatches])).slice(0, 5);
  }, [query]);

  const results = useMemo(() => {
    if (!query) {
      return { cuisines: [], restaurants: [], dishes: [] };
    }
    const cuisines = ALL_CUISINES.filter((c) => c.toLowerCase().includes(query));
    const restaurants = RESTAURANTS.filter((r) =>
      `${r.name} ${r.tagline} ${r.cuisines.join(' ')} ${r.neighborhood} ${r.city}`
        .toLowerCase()
        .includes(query)
    );
    const dishes = DISHES.filter((d) =>
      `${d.name} ${d.description} ${d.ingredients.join(' ')} ${d.tags.join(' ')}`
        .toLowerCase()
        .includes(query)
    );
    return { cuisines, restaurants, dishes };
  }, [query]);

  const totalResults =
    results.cuisines.length + results.restaurants.length + results.dishes.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
          Smart Search
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
          Search Kitchens, Plates &amp; Cuisines
        </h1>

        <form onSubmit={handleSubmit} className="mt-5 relative">
          <label htmlFor="smart-search-input" className="sr-only">
            Search restaurants, dishes, or ingredients
          </label>
          <SearchIcon
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted dark:text-dark-muted"
            aria-hidden="true"
          />
          <input
            id="smart-search-input"
            type="text"
            value={inputValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Try “kothu parotta”, “ghee roast”, “jigarthanda”, “biryani”..."
            className="h-13 w-full rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface pl-12 pr-12 text-base text-ink dark:text-dark-text shadow-(--shadow-soft)"
          />
          {inputValue && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-ink/8 dark:hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </form>

        {/* Live Suggestions */}
        {suggestions.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Search suggestions">
            <span className="text-xs font-medium text-muted dark:text-dark-muted">Suggestions:</span>
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => applyTerm(s)}
                className="min-h-[34px] rounded-full bg-surface dark:bg-dark-surface border border-ink/10 dark:border-white/12 px-3 text-xs font-medium text-ink dark:text-dark-text hover:border-flame transition"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <div className="mt-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted dark:text-dark-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Recent Searches
              </span>
              <button
                type="button"
                onClick={clearRecentSearches}
                className="inline-flex items-center gap-1 text-xs font-semibold text-flame-text dark:text-flame-dark hover:underline"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                Clear history
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => applyTerm(term)}
                  className="min-h-[38px] rounded-full bg-surface dark:bg-dark-surface border border-ink/10 dark:border-white/12 px-4 text-xs font-medium text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8 transition"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Grouped Results */}
      {!query ? (
        <div className="mt-10 rounded-[24px] bg-surface dark:bg-dark-surface p-8 border border-ink/8 dark:border-white/10">
          <h2 className="font-display text-xl font-bold text-ink dark:text-dark-text">
            Popular Cuisines
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {ALL_CUISINES.map((c) => (
              <Link
                key={c}
                to={`/discover?cuisine=${encodeURIComponent(c)}`}
                className="inline-flex min-h-[40px] items-center rounded-full border border-ink/12 dark:border-white/15 px-4 text-sm font-medium text-ink dark:text-dark-text hover:border-flame transition"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      ) : totalResults === 0 ? (
        <div className="mt-10 rounded-[24px] bg-surface dark:bg-dark-surface p-10 text-center border border-ink/8 dark:border-white/10">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
            No matches for “{inputValue}”
          </h2>
          <p className="mt-2 text-sm text-muted dark:text-dark-muted">
            Try searching for Chettinad, Kongu, Ambur Biryani, or ingredients like seeraga samba, ghee, or millet.
          </p>
          <button
            type="button"
            onClick={() => handleSearchChange('')}
            className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-flame px-6 text-sm font-semibold text-ink"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {results.cuisines.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-ink dark:text-dark-text">
                Cuisines ({results.cuisines.length})
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {results.cuisines.map((c) => (
                  <Link
                    key={c}
                    to={`/discover?cuisine=${encodeURIComponent(c)}`}
                    className="inline-flex min-h-[40px] items-center rounded-full bg-sage/20 px-4 text-sm font-semibold text-sage-dark dark:text-sage hover:bg-sage/30 transition"
                  >
                    {c}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.restaurants.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-ink dark:text-dark-text">
                Restaurants ({results.restaurants.length})
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {results.restaurants.map((r) => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>
            </section>
          )}

          {results.dishes.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-ink dark:text-dark-text">
                Dishes ({results.dishes.length})
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {results.dishes.map((dish) => (
                  <DishCard key={dish.id} dish={dish} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
