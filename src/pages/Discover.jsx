import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
  Star,
  Clock,
  RotateCcw,
} from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { RestaurantCard } from '../components/restaurant/RestaurantCard';
import { formatINR } from '../utils/pricing';

const ALL_CUISINES = Array.from(
  new Set(RESTAURANTS.flatMap((r) => r.cuisines))
).sort();

export default function Discover() {
  const [searchParams, setSearchParams] = useSearchParams();

  const view = searchParams.get('view') === 'list' ? 'list' : 'grid';
  const query = searchParams.get('q') || '';
  const cuisine = searchParams.get('cuisine') || '';
  const collection = searchParams.get('collection') || '';
  const vegOnly = searchParams.get('veg') === 'true';
  const minRating = Number(searchParams.get('rating') || 0);
  const maxPrice = Number(searchParams.get('price') || 0);
  const maxTime = Number(searchParams.get('time') || 0);
  const sort = searchParams.get('sort') || 'rating';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'false' || value === '0') {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    Boolean(query || cuisine || collection || vegOnly || minRating || maxPrice || maxTime);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESTAURANTS.filter((r) => {
      if (vegOnly && !r.isVegOnly) return false;
      if (cuisine && !r.cuisines.some((c) => c.toLowerCase() === cuisine.toLowerCase())) {
        return false;
      }
      if (
        collection &&
        !r.collections.some((c) => c.toLowerCase() === collection.toLowerCase())
      ) {
        return false;
      }
      if (minRating && r.rating < minRating) return false;
      if (maxPrice && r.priceForTwo > maxPrice) return false;
      if (maxTime && r.deliveryTimeMins > maxTime) return false;
      if (q) {
        const hay = `${r.name} ${r.tagline} ${r.cuisines.join(' ')} ${r.neighborhood} ${r.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sort === 'deliveryTime') return a.deliveryTimeMins - b.deliveryTimeMins;
      if (sort === 'priceLow') return a.priceForTwo - b.priceForTwo;
      if (sort === 'priceHigh') return b.priceForTwo - a.priceForTwo;
      return b.rating - a.rating;
    });
  }, [query, cuisine, collection, vegOnly, minRating, maxPrice, maxTime, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
            Curated Directory · Demo Data
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
            Discover Kitchens
          </h1>
          <p className="mt-1 text-sm text-muted dark:text-dark-muted">
            {filtered.length} of {RESTAURANTS.length} kitchens shown
            {collection ? ` · Collection: ${collection}` : ''}
          </p>
        </div>

        {/* View Toggle & Sort */}
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="discover-sort" className="sr-only">
            Sort restaurants
          </label>
          <select
            id="discover-sort"
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="min-h-[44px] rounded-full border border-ink/12 dark:border-white/15 bg-surface dark:bg-dark-surface px-4 text-sm font-medium text-ink dark:text-dark-text"
          >
            <option value="rating">Sort: Highest Rated</option>
            <option value="deliveryTime">Sort: Fastest Delivery</option>
            <option value="priceLow">Sort: Price Low to High</option>
            <option value="priceHigh">Sort: Price High to Low</option>
          </select>

          <div
            role="group"
            aria-label="Layout view"
            className="inline-flex rounded-full border border-ink/12 dark:border-white/15 bg-surface dark:bg-dark-surface p-1"
          >
            <button
              type="button"
              onClick={() => updateParam('view', 'grid')}
              aria-pressed={view === 'grid'}
              aria-label="Grid view"
              className={`flex h-9 w-10 items-center justify-center rounded-full transition ${
                view === 'grid'
                  ? 'bg-ink text-cream dark:bg-dark-text dark:text-ink'
                  : 'text-muted dark:text-dark-muted'
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => updateParam('view', 'list')}
              aria-pressed={view === 'list'}
              aria-label="List view"
              className={`flex h-9 w-10 items-center justify-center rounded-full transition ${
                view === 'list'
                  ? 'bg-ink text-cream dark:bg-dark-text dark:text-ink'
                  : 'text-muted dark:text-dark-muted'
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="mt-6 rounded-[18px] bg-surface dark:bg-dark-surface p-4 border border-ink/8 dark:border-white/10 shadow-(--shadow-soft)">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {/* Search */}
          <div className="relative lg:col-span-2">
            <label htmlFor="discover-search" className="sr-only">
              Filter kitchens by name or cuisine
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted dark:text-dark-muted"
              aria-hidden="true"
            />
            <input
              id="discover-search"
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Filter by kitchen, dish, area..."
              className="h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated pl-10 pr-4 text-sm text-ink dark:text-dark-text"
            />
          </div>

          {/* Cuisine */}
          <div>
            <label htmlFor="filter-cuisine" className="sr-only">
              Filter by cuisine
            </label>
            <select
              id="filter-cuisine"
              value={cuisine}
              onChange={(e) => updateParam('cuisine', e.target.value)}
              className="h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
            >
              <option value="">All Cuisines</option>
              {ALL_CUISINES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Min Rating */}
          <div>
            <label htmlFor="filter-rating" className="sr-only">
              Minimum rating
            </label>
            <select
              id="filter-rating"
              value={minRating}
              onChange={(e) => updateParam('rating', e.target.value)}
              className="h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
            >
              <option value="0">Any Rating</option>
              <option value="4.6">4.6+ Rated</option>
              <option value="4.8">4.8+ Top Rated</option>
            </select>
          </div>

          {/* Max Price */}
          <div>
            <label htmlFor="filter-price" className="sr-only">
              Max price for two
            </label>
            <select
              id="filter-price"
              value={maxPrice}
              onChange={(e) => updateParam('price', e.target.value)}
              className="h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
            >
              <option value="0">Any Budget</option>
              <option value="550">Under ₹550 for two</option>
              <option value="800">Under ₹800 for two</option>
            </select>
          </div>

          {/* Max Delivery Time */}
          <div>
            <label htmlFor="filter-time" className="sr-only">
              Maximum delivery time
            </label>
            <select
              id="filter-time"
              value={maxTime}
              onChange={(e) => updateParam('time', e.target.value)}
              className="h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
            >
              <option value="0">Any Delivery Time</option>
              <option value="25">Under 25 mins</option>
              <option value="32">Under 32 mins</option>
            </select>
          </div>
        </div>

        {/* Toggle Pills */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-ink/6 dark:border-white/8 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => updateParam('veg', !vegOnly)}
              aria-pressed={vegOnly}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-3.5 text-xs font-semibold transition ${
                vegOnly
                  ? 'border-sage bg-sage text-ink'
                  : 'border-ink/12 dark:border-white/15 text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Pure Veg Only
            </button>

            {collection && (
              <button
                type="button"
                onClick={() => updateParam('collection', '')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-flame/15 px-3.5 text-xs font-semibold text-flame-text dark:text-flame-dark"
              >
                {collection}
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-flame-text dark:text-flame-dark hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[24px] bg-surface dark:bg-dark-surface p-10 text-center border border-ink/8 dark:border-white/10">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
            No kitchens match those filters
          </h2>
          <p className="mt-2 text-sm text-muted dark:text-dark-muted">
            Try loosening your budget, delivery window, or veg-only filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-semibold text-ink hover:brightness-95 transition"
          >
            Reset all filters
          </button>
        </div>
      ) : view === 'grid' ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {filtered.map((restaurant) => (
            <Link
              key={restaurant.id}
              to={`/restaurant/${restaurant.id}`}
              className="group flex flex-col sm:flex-row overflow-hidden rounded-[18px] bg-surface dark:bg-dark-surface border border-ink/8 dark:border-white/10 shadow-(--shadow-soft) hover:shadow-(--shadow-card) transition"
            >
              <div className="sm:w-64 shrink-0 aspect-[3/2] sm:aspect-auto overflow-hidden bg-ink/5">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  width={600}
                  height={400}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-ink dark:text-dark-text group-hover:text-flame-text dark:group-hover:text-flame-dark">
                      {restaurant.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-ink/6 dark:bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-ink dark:text-dark-text">
                      <Star className="h-3.5 w-3.5 fill-flame text-flame" aria-hidden="true" />
                      {restaurant.rating} (demo)
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted dark:text-dark-muted">
                    {restaurant.cuisines.join(' · ')} · {restaurant.neighborhood}, {restaurant.city}
                  </p>
                  <p className="mt-2 text-sm text-body/85 dark:text-dark-text/80">
                    {restaurant.tagline}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted dark:text-dark-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-flame-text dark:text-flame-dark" aria-hidden="true" />
                    {restaurant.deliveryTimeMins} mins
                  </span>
                  <span>{formatINR(restaurant.priceForTwo)} for two</span>
                  {restaurant.isVegOnly && (
                    <span className="rounded-full bg-sage/20 px-2.5 py-0.5 font-semibold text-sage-dark dark:text-sage">
                      Pure Veg
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
