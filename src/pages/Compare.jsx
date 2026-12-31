import { Link } from 'react-router-dom';
import { Clock, Plus, Scale, Star, Trash2, X } from 'lucide-react';
import { RESTAURANTS, getRestaurantById } from '../data/restaurants';
import { useUiStore } from '../store/uiStore';
import { formatINR } from '../utils/pricing';

export default function Compare() {
  const compareIds = useUiStore((s) => s.compareIds);
  const toggleCompare = useUiStore((s) => s.toggleCompare);
  const clearCompare = useUiStore((s) => s.clearCompare);

  const selectedRestaurants = compareIds
    .map((id) => getRestaurantById(id))
    .filter(Boolean);

  const availableToAdd = RESTAURANTS.filter((r) => !compareIds.includes(r.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            Side-by-Side Comparison
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
            Compare Kitchens ({selectedRestaurants.length}/3)
          </h1>
          <p className="mt-1 text-sm text-muted dark:text-dark-muted">
            Compare up to 3 restaurants across rating, delivery time, price for two, and diet.
          </p>
        </div>

        {selectedRestaurants.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/15 dark:border-white/15 px-4 text-xs font-semibold text-muted dark:text-dark-muted hover:text-flame-text"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear All
          </button>
        )}
      </div>

      {/* Quick Add Selector */}
      {selectedRestaurants.length < 3 && (
        <div className="mt-6 rounded-[18px] bg-surface dark:bg-dark-surface p-4 border border-ink/8 dark:border-white/10">
          <label
            htmlFor="add-compare-select"
            className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-dark-muted"
          >
            Add a kitchen to compare
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            <select
              id="add-compare-select"
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) {
                  toggleCompare(e.target.value);
                  e.target.value = '';
                }
              }}
              className="h-11 flex-1 max-w-md rounded-full border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-4 text-sm text-ink dark:text-dark-text"
            >
              <option value="" disabled>
                Choose a restaurant ({3 - selectedRestaurants.length} slots left)...
              </option>
              {availableToAdd.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} — {r.cuisines.join(', ')} ({r.city})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {selectedRestaurants.length === 0 ? (
        <div className="mt-8 rounded-[24px] bg-surface dark:bg-dark-surface p-10 text-center border border-ink/8 dark:border-white/10">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
            No kitchens selected yet
          </h2>
          <p className="mt-2 text-sm text-muted dark:text-dark-muted">
            Use the dropdown above or click the scale icon on any restaurant card in Discover.
          </p>
          <Link
            to="/discover"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-semibold text-ink"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Browse Kitchens
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {selectedRestaurants.map((r) => (
            <article
              key={r.id}
              className="flex flex-col overflow-hidden rounded-[20px] bg-surface dark:bg-dark-surface border border-ink/10 dark:border-white/10 shadow-(--shadow-card)"
            >
              <div className="relative aspect-[3/2] bg-ink/5">
                <img
                  src={r.image}
                  alt={r.name}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => toggleCompare(r.id)}
                  aria-label={`Remove ${r.name} from comparison`}
                  className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 dark:bg-dark-bg/90 text-ink dark:text-dark-text shadow-(--shadow-soft)"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-xl font-bold text-ink dark:text-dark-text">
                  {r.name}
                </h2>
                <p className="mt-1 text-xs text-muted dark:text-dark-muted">
                  {r.cuisines.join(' · ')}
                </p>

                <dl className="mt-4 space-y-2.5 border-t border-ink/8 dark:border-white/10 pt-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted dark:text-dark-muted">Demo Rating</dt>
                    <dd className="inline-flex items-center gap-1 font-semibold">
                      <Star className="h-3.5 w-3.5 fill-flame text-flame" aria-hidden="true" />
                      {r.rating} ({r.reviewCount})
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted dark:text-dark-muted">Delivery Time</dt>
                    <dd className="inline-flex items-center gap-1 font-semibold">
                      <Clock className="h-3.5 w-3.5 text-flame-text dark:text-flame-dark" aria-hidden="true" />
                      {r.deliveryTimeMins} mins
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted dark:text-dark-muted">Price for Two</dt>
                    <dd className="font-semibold">{formatINR(r.priceForTwo)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted dark:text-dark-muted">Delivery Fee</dt>
                    <dd className="font-semibold">{formatINR(r.deliveryFee)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted dark:text-dark-muted">Diet</dt>
                    <dd className="font-semibold">{r.isVegOnly ? 'Pure Veg' : 'Veg & Non-Veg'}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted dark:text-dark-muted">Location</dt>
                    <dd className="text-right font-medium">
                      {r.neighborhood}, {r.city}
                    </dd>
                  </div>
                </dl>

                <Link
                  to={`/restaurant/${r.id}`}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-flame px-5 text-sm font-semibold text-ink hover:brightness-95 transition"
                >
                  Explore Menu
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
