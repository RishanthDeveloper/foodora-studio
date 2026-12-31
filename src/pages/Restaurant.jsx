import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Heart,
  MapPin,
  Scale,
  Search,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { getRestaurantById } from '../data/restaurants';
import { getDishesByRestaurant } from '../data/dishes';
import { useUserStore } from '../store/userStore';
import { useUiStore } from '../store/uiStore';
import { useCartStore } from '../store/cartStore';
import { DishCard } from '../components/food/DishCard';
import { DishModal } from '../components/food/DishModal';
import { formatINR } from '../utils/pricing';

export default function Restaurant() {
  const { id } = useParams();
  const restaurant = getRestaurantById(id);
  const dishes = useMemo(() => (restaurant ? getDishesByRestaurant(restaurant.id) : []), [restaurant]);

  const [menuQuery, setMenuQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedDish, setSelectedDish] = useState(null);

  const favRestIds = useUserStore((s) => s.favouriteRestaurantIds);
  const toggleFavRest = useUserStore((s) => s.toggleFavouriteRestaurant);
  const addRecentlyViewed = useUserStore((s) => s.addRecentlyViewed);
  const compareIds = useUiStore((s) => s.compareIds);
  const toggleCompare = useUiStore((s) => s.toggleCompare);
  const addToast = useUiStore((s) => s.addToast);
  const cartItems = useCartStore((s) => s.items);
  const cartRestaurantId = useCartStore((s) => s.restaurantId);

  useEffect(() => {
    if (restaurant) {
      addRecentlyViewed(restaurant.id);
    }
  }, [restaurant, addRecentlyViewed]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(dishes.flatMap((d) => d.categories)));
    return ['All', ...cats];
  }, [dishes]);

  const popularDishes = useMemo(
    () => [...dishes].sort((a, b) => b.popularityScore - a.popularityScore).slice(0, 3),
    [dishes]
  );

  const filteredDishes = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();
    return dishes.filter((dish) => {
      if (vegOnly && !dish.isVeg) return false;
      if (activeCategory !== 'All' && !dish.categories.includes(activeCategory)) return false;
      if (q) {
        const hay = `${dish.name} ${dish.description} ${dish.ingredients.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [dishes, vegOnly, activeCategory, menuQuery]);

  if (!restaurant) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-ink dark:text-dark-text">
          Kitchen not found
        </h1>
        <p className="mt-2 text-sm text-muted dark:text-dark-muted">
          The restaurant you requested is not in our curated directory.
        </p>
        <Link
          to="/discover"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-semibold text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse Kitchens
        </Link>
      </div>
    );
  }

  const isFav = favRestIds.includes(restaurant.id);
  const isCompared = compareIds.includes(restaurant.id);
  const restaurantCartCount =
    cartRestaurantId === restaurant.id
      ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
      : 0;

  return (
    <div className="pb-16">
      {/* Restaurant Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Link
          to="/discover"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-muted dark:text-dark-muted hover:text-ink dark:hover:text-dark-text transition"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Discover
        </Link>

        <div className="mt-4 overflow-hidden rounded-[20px] bg-surface dark:bg-dark-surface border border-ink/10 dark:border-white/10 shadow-(--shadow-card)">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 aspect-[16/9] overflow-hidden bg-ink/5">
              <img
                src={restaurant.image}
                alt={`${restaurant.name} signature dish`}
                width={900}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-ink/6 dark:bg-white/10 px-3 py-1 text-xs font-semibold text-ink dark:text-dark-text">
                    <Star className="h-3.5 w-3.5 fill-flame text-flame" aria-hidden="true" />
                    {restaurant.rating} ({restaurant.reviewCount.toLocaleString('en-IN')} demo reviews)
                  </span>
                  {restaurant.isVegOnly && (
                    <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-ink">
                      Pure Veg Kitchen
                    </span>
                  )}
                </div>

                <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
                  {restaurant.name}
                </h1>
                <p className="mt-2 text-base text-muted dark:text-dark-muted">
                  {restaurant.tagline}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-body/85 dark:text-dark-text/85">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-flame-text dark:text-flame-dark" aria-hidden="true" />
                    {restaurant.neighborhood}, {restaurant.city}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-flame-text dark:text-flame-dark" aria-hidden="true" />
                    {restaurant.deliveryTimeMins} mins · Hours: {restaurant.openingHours} (demo)
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted dark:text-dark-muted">
                  Cuisines: {restaurant.cuisines.join(', ')} · {formatINR(restaurant.priceForTwo)} for two
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const added = toggleFavRest(restaurant.id);
                    addToast({
                      title: added ? 'Kitchen saved' : 'Removed from saved',
                      message: restaurant.name,
                      type: 'info',
                      duration: 2200,
                    });
                  }}
                  aria-pressed={isFav}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-semibold transition ${
                    isFav
                      ? 'border-flame bg-flame/15 text-flame-text dark:text-flame-dark'
                      : 'border-ink/15 dark:border-white/15 text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isFav ? 'fill-flame text-flame' : ''}`} aria-hidden="true" />
                  {isFav ? 'Saved' : 'Save Kitchen'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const res = toggleCompare(restaurant.id);
                    if (res.action === 'added') {
                      addToast({
                        title: 'Added to comparison',
                        message: restaurant.name,
                        type: 'success',
                        duration: 2200,
                      });
                    }
                  }}
                  aria-pressed={isCompared}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-sm font-semibold transition ${
                    isCompared
                      ? 'border-sage bg-sage text-ink'
                      : 'border-ink/15 dark:border-white/15 text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8'
                  }`}
                >
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  {isCompared ? 'In Comparison' : 'Compare'}
                </button>

                {restaurantCartCount > 0 && (
                  <Link
                    to="/cart"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-5 text-sm font-semibold text-ink hover:brightness-95 transition"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    View Cart ({restaurantCartCount})
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Items */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
          Kitchen Signatures
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} onCustomize={setSelectedDish} />
          ))}
        </div>
      </section>

      {/* Sticky Category Nav & Menu Search */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="sticky top-16 z-30 -mx-4 px-4 py-3 bg-cream/95 dark:bg-dark-bg/95 backdrop-blur-md border-y border-ink/8 dark:border-white/10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`min-h-[38px] shrink-0 rounded-full px-4 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'bg-ink text-cream dark:bg-dark-text dark:text-ink'
                      : 'bg-surface dark:bg-dark-surface text-ink dark:text-dark-text border border-ink/10 dark:border-white/12'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <label htmlFor="menu-search" className="sr-only">
                  Search menu items
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="menu-search"
                  type="search"
                  value={menuQuery}
                  onChange={(e) => setMenuQuery(e.target.value)}
                  placeholder="Search this menu..."
                  className="h-10 w-full rounded-full border border-ink/12 dark:border-white/15 bg-surface dark:bg-dark-surface pl-9 pr-3 text-sm text-ink dark:text-dark-text"
                />
              </div>

              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                aria-pressed={vegOnly}
                className={`min-h-[40px] shrink-0 rounded-full border px-3.5 text-xs font-semibold transition ${
                  vegOnly
                    ? 'border-sage bg-sage text-ink'
                    : 'border-ink/12 dark:border-white/15 bg-surface dark:bg-dark-surface text-ink dark:text-dark-text'
                }`}
              >
                Veg only
              </button>
            </div>
          </div>
        </div>

        {/* Full Menu Grid */}
        <div className="mt-6">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
            Full Menu ({filteredDishes.length})
          </h2>
          {filteredDishes.length === 0 ? (
            <div className="mt-4 rounded-[18px] bg-surface dark:bg-dark-surface p-8 text-center border border-ink/8 dark:border-white/10">
              <p className="text-sm text-muted dark:text-dark-muted">
                No dishes match your menu filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMenuQuery('');
                  setVegOnly(false);
                  setActiveCategory('All');
                }}
                className="mt-3 min-h-[40px] rounded-full bg-flame px-5 text-xs font-semibold text-ink"
              >
                Reset menu filter
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDishes.map((dish) => (
                <DishCard key={dish.id} dish={dish} onCustomize={setSelectedDish} />
              ))}
            </div>
          )}
        </div>
      </section>

      <DishModal
        dish={selectedDish}
        open={Boolean(selectedDish)}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}
