import { Link } from 'react-router-dom';
import { Heart, Clock, Star, Scale } from 'lucide-react';
import { useUserStore } from '../../store/userStore';
import { useUiStore } from '../../store/uiStore';
import { formatINR } from '../../utils/pricing';

export function RestaurantCard({ restaurant }) {
  const favouriteIds = useUserStore((s) => s.favouriteRestaurantIds);
  const toggleFavourite = useUserStore((s) => s.toggleFavouriteRestaurant);
  const compareIds = useUiStore((s) => s.compareIds);
  const toggleCompare = useUiStore((s) => s.toggleCompare);
  const addToast = useUiStore((s) => s.addToast);

  const isFav = favouriteIds.includes(restaurant.id);
  const isCompared = compareIds.includes(restaurant.id);

  const handleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleFavourite(restaurant.id);
    addToast({
      title: added ? 'Saved to favourites' : 'Removed from favourites',
      message: restaurant.name,
      type: 'info',
      duration: 2200,
    });
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const res = toggleCompare(restaurant.id);
    if (res.action === 'added') {
      addToast({
        title: 'Added to comparison',
        message: `${restaurant.name} ready to compare`,
        type: 'success',
        duration: 2200,
      });
    }
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[18px] bg-surface dark:bg-dark-surface border border-ink/8 dark:border-white/10 shadow-(--shadow-soft) hover:shadow-(--shadow-card) transition-shadow duration-300">
      <Link to={`/restaurant/${restaurant.id}`} className="block focus:outline-none">
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-ink/5 dark:bg-white/5">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            width={600}
            height={400}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/65 to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-surface/95 dark:bg-dark-bg/90 px-2.5 py-1 text-xs font-semibold text-ink dark:text-dark-text shadow-(--shadow-soft)">
              <Clock className="h-3 w-3 text-flame-text dark:text-flame-dark" aria-hidden="true" />
              {restaurant.deliveryTimeMins} mins (demo)
            </span>
            {restaurant.isVegOnly && (
              <span className="rounded-full bg-sage px-2.5 py-1 text-[11px] font-semibold text-ink">
                Pure Veg
              </span>
            )}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-ink dark:text-dark-text group-hover:text-flame-text dark:group-hover:text-flame-dark transition-colors">
              {restaurant.name}
            </h3>
            <span
              title="Demo rating"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink/6 dark:bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-ink dark:text-dark-text"
            >
              <Star className="h-3.5 w-3.5 fill-flame text-flame" aria-hidden="true" />
              {restaurant.rating}
            </span>
          </div>

          <p className="mt-1 line-clamp-1 text-xs text-muted dark:text-dark-muted">
            {restaurant.cuisines.join(' · ')} · {restaurant.neighborhood}, {restaurant.city}
          </p>

          <p className="mt-2 line-clamp-2 text-sm text-body/85 dark:text-dark-text/80">
            {restaurant.tagline}
          </p>

          <div className="mt-3 flex items-center justify-between border-t border-ink/6 dark:border-white/8 pt-3 text-xs text-muted dark:text-dark-muted">
            <span>{formatINR(restaurant.priceForTwo)} for two (demo)</span>
            <span>{restaurant.reviewCount.toLocaleString('en-IN')} reviews</span>
          </div>
        </div>
      </Link>

      {/* Top-right action buttons */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleCompare}
          aria-pressed={isCompared}
          aria-label={isCompared ? `Remove ${restaurant.name} from compare` : `Compare ${restaurant.name}`}
          className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition ${
            isCompared
              ? 'bg-sage text-ink shadow-(--shadow-soft)'
              : 'bg-surface/90 dark:bg-dark-bg/85 text-ink dark:text-dark-text hover:bg-surface'
          }`}
        >
          <Scale className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleFav}
          aria-pressed={isFav}
          aria-label={isFav ? `Remove ${restaurant.name} from favourites` : `Save ${restaurant.name} to favourites`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 dark:bg-dark-bg/85 text-ink dark:text-dark-text backdrop-blur-md hover:bg-surface transition"
        >
          <Heart
            className={`h-4 w-4 ${isFav ? 'fill-flame text-flame' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
