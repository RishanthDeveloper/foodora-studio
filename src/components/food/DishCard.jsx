import { Link } from 'react-router-dom';
import { Plus, Heart, Flame } from 'lucide-react';
import { VegIndicator } from '../common/VegIndicator';
import { useCartStore } from '../../store/cartStore';
import { useUserStore } from '../../store/userStore';
import { useUiStore } from '../../store/uiStore';
import { formatINR } from '../../utils/pricing';
import { getRestaurantById } from '../../data/restaurants';

export function DishCard({ dish, onCustomize, reasonTags = null }) {
  const addItem = useCartStore((s) => s.addItem);
  const favDishIds = useUserStore((s) => s.favouriteDishIds);
  const toggleFavDish = useUserStore((s) => s.toggleFavouriteDish);
  const addToast = useUiStore((s) => s.addToast);

  const isFav = favDishIds.includes(dish.id);
  const restaurant = getRestaurantById(dish.restaurantId);

  const handleQuickAdd = () => {
    const res = addItem(dish, { quantity: 1 });
    addToast({
      title: res.replacedRestaurant ? 'Started fresh cart' : 'Added to cart',
      message: `${dish.name} · ${formatINR(dish.price)}`,
      type: 'success',
      duration: 2400,
    });
  };

  const handleFav = () => {
    const added = toggleFavDish(dish.id);
    addToast({
      title: added ? 'Dish saved' : 'Dish removed',
      message: dish.name,
      type: 'info',
      duration: 2000,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-[18px] bg-surface dark:bg-dark-surface border border-ink/8 dark:border-white/10 shadow-(--shadow-soft) hover:shadow-(--shadow-card) transition-shadow duration-300">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-ink/5 dark:bg-white/5">
        <img
          src={dish.image}
          alt={dish.name}
          width={600}
          height={400}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <button
          type="button"
          onClick={handleFav}
          aria-pressed={isFav}
          aria-label={isFav ? `Remove ${dish.name} from saved dishes` : `Save ${dish.name}`}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 dark:bg-dark-bg/85 text-ink dark:text-dark-text backdrop-blur-md hover:bg-surface transition"
        >
          <Heart className={`h-4 w-4 ${isFav ? 'fill-flame text-flame' : ''}`} aria-hidden="true" />
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/95 dark:bg-dark-bg/90 px-2.5 py-1 text-xs font-medium text-ink dark:text-dark-text">
            <VegIndicator isVeg={dish.isVeg} />
            {dish.isVeg ? 'Veg' : 'Non-Veg'}
          </span>
          {dish.spiceLevel >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-semibold text-cream">
              <Flame className="h-3 w-3 text-flame" aria-hidden="true" />
              Spice {dish.spiceLevel}/3
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        {restaurant && (
          <Link
            to={`/restaurant/${restaurant.id}`}
            className="text-xs font-semibold text-flame-text dark:text-flame-dark hover:underline"
          >
            {restaurant.name}
          </Link>
        )}
        <h3 className="mt-1 font-display text-lg font-bold text-ink dark:text-dark-text">
          {dish.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted dark:text-dark-muted">
          {dish.description}
        </p>

        {reasonTags && reasonTags.length > 0 && (
          <div className="mt-3 rounded-[10px] bg-sage/15 px-3 py-2 text-xs text-sage-dark dark:text-sage">
            <span className="font-semibold">Why this matched: </span>
            {reasonTags.join(' · ')}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="font-display text-lg font-bold text-ink dark:text-dark-text">
            {formatINR(dish.price)}
          </span>
          <div className="flex items-center gap-2">
            {onCustomize && (
              <button
                type="button"
                onClick={() => onCustomize(dish)}
                className="min-h-[40px] rounded-full border border-ink/15 dark:border-white/15 px-3.5 text-xs font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8 transition"
              >
                Customize
              </button>
            )}
            <button
              type="button"
              onClick={handleQuickAdd}
              aria-label={`Quick add ${dish.name} to cart`}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-flame px-4 text-xs font-semibold text-ink hover:brightness-95 active:scale-[0.98] transition"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
