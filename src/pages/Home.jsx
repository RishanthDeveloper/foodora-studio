import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Search,
  ArrowRight,
  Sparkles,
  Copy,
  Check,
  Clock,
  SlidersHorizontal,
  Compass,
} from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { DISHES } from '../data/dishes';
import { COUPONS } from '../data/coupons';
import { getTimeAwareOffer } from '../data/config';
import { useUiStore } from '../store/uiStore';
import { RestaurantCard } from '../components/restaurant/RestaurantCard';
import { DishCard } from '../components/food/DishCard';

gsap.registerPlugin(ScrollTrigger);

const CUISINE_CATEGORIES = [
  { label: 'South Indian', note: 'Dosa, Idli & Filter Kaapi' },
  { label: 'North Indian', note: 'Tandoor & Copper Dals' },
  { label: 'Coastal', note: 'Ghee Roast & Coconut' },
  { label: 'Hyderabadi', note: 'Saffron Dum Biryani' },
  { label: 'Pan-Asian', note: 'Dim Sum & Wok Bowls' },
  { label: 'Italian', note: '72h Sourdough Pies' },
  { label: 'Healthy', note: 'Millet & Harvest Bowls' },
  { label: 'Desserts', note: 'Mithai & Artisanal Bakes' },
];

const COLLECTIONS = [
  {
    name: 'Coastal Trails',
    subtitle: 'Mangalorean ghee roasts, appams & pepper curries',
    count: '2 Kitchens',
  },
  {
    name: 'Royal Dum Kitchens',
    subtitle: 'Saffron-sealed handis and slow-pounded haleem',
    count: '2 Kitchens',
  },
  {
    name: 'Pure Veg Icons',
    subtitle: 'Heirloom tiffins, royal thalis & millet bowls',
    count: '5 Kitchens',
  },
  {
    name: 'Sweet Finale',
    subtitle: 'Saffron tres leches, matka kulfi & warm jalebi',
    count: '2 Kitchens',
  },
];

const SAMPLE_TESTIMONIALS = [
  {
    quote:
      'The Taste Explorer helped me find a pepper-forward coastal curry without guessing spice levels.',
    author: 'Ananya R.',
    city: 'Bengaluru',
  },
  {
    quote:
      'Seeing delivery fees, GST, and coupon caps right inside the cart made checkout effortless.',
    author: 'Kabir M.',
    city: 'Mumbai',
  },
  {
    quote:
      'Food Mood matched my rainy-evening comfort craving to 24-hour Dal Bukhara in seconds.',
    author: 'Meera S.',
    city: 'Delhi NCR',
  },
];

export default function Home() {
  const [heroQuery, setHeroQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(null);
  const selectedCity = useUiStore((s) => s.selectedCity);
  const addToast = useUiStore((s) => s.addToast);
  const navigate = useNavigate();
  const rootRef = useRef(null);

  const timeOffer = getTimeAwareOffer();
  const featuredRestaurants = RESTAURANTS.filter((r) => r.featured).slice(0, 6);
  const trendingDishes = [...DISHES]
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 6);
  const activeCoupons = COUPONS.filter((c) => c.code !== 'MONSOON10');

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.gsap-reveal').forEach((section) => {
          gsap.from(section, {
            opacity: 0,
            y: 24,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/search');
    }
  };

  const handleCopyCoupon = (code) => {
    try {
      navigator.clipboard?.writeText(code);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedCode(code);
    addToast({
      title: `Coupon ${code} copied`,
      message: 'Apply it in your cart before checkout.',
      type: 'success',
      duration: 2400,
    });
    setTimeout(() => setCopiedCode(null), 2200);
  };

  return (
    <div ref={rootRef} className="pb-12">
      {/* 1. Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-sage/20 px-3.5 py-1.5 text-xs font-semibold text-sage-dark dark:text-sage">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{timeOffer.badge} · {selectedCity} (Demo Data)</span>
            </div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-ink dark:text-dark-text">
              Discover. Crave.{' '}
              <span className="text-flame-text dark:text-flame-dark">Experience.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-muted dark:text-dark-muted">
              An editorial table for regional Indian kitchens, heirloom recipes, and flavour-first discovery across {selectedCity} and beyond.
            </p>

            {/* Quick Search */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center max-w-xl"
            >
              <label htmlFor="hero-search-input" className="sr-only">
                Search restaurants, dishes, or cuisines
              </label>
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted dark:text-dark-muted"
                  aria-hidden="true"
                />
                <input
                  id="hero-search-input"
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search biryani, ghee roast, sourdough..."
                  className="h-12 w-full rounded-full border border-ink/12 dark:border-white/15 bg-surface dark:bg-dark-surface pl-11 pr-4 text-sm text-ink dark:text-dark-text placeholder:text-muted dark:placeholder:text-dark-muted shadow-(--shadow-soft)"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-flame px-6 text-sm font-semibold text-ink hover:brightness-95 transition shadow-(--shadow-soft)"
              >
                Search
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/discover"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream dark:bg-dark-text dark:text-ink hover:opacity-90 transition"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Browse All 16 Kitchens
              </Link>
              <Link
                to="/taste-explorer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-5 py-2.5 text-sm font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8 transition"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Taste Explorer
              </Link>
              <Link
                to="/mood"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-5 py-2.5 text-sm font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8 transition"
              >
                <Sparkles className="h-4 w-4 text-flame-text dark:text-flame-dark" aria-hidden="true" />
                Food Mood
              </Link>
            </div>
          </div>

          {/* Editorial Hero Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[24px] bg-surface dark:bg-dark-surface p-3 shadow-(--shadow-float) border border-ink/10 dark:border-white/10">
              <div className="aspect-[3/2] overflow-hidden rounded-[18px]">
                <img
                  src="/images/restaurants/r3.svg"
                  alt="Karavali Coast House signature coastal plate"
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-1">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-flame-text dark:text-flame-dark">
                    Time-Aware Demo Offer
                  </p>
                  <p className="font-display text-base font-bold text-ink dark:text-dark-text">
                    {timeOffer.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCoupon(timeOffer.code)}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-flame px-3.5 text-xs font-bold text-ink hover:brightness-95 transition"
                >
                  {copiedCode === timeOffer.code ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {timeOffer.code}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
              Explore by Cuisine
            </h2>
            <p className="mt-1 text-sm text-muted dark:text-dark-muted">
              Jump straight into regional traditions or global craft kitchens.
            </p>
          </div>
          <Link
            to="/discover"
            className="text-sm font-semibold text-flame-text dark:text-flame-dark hover:underline shrink-0"
          >
            View all
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {CUISINE_CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              to={`/discover?cuisine=${encodeURIComponent(cat.label)}`}
              className="group rounded-[14px] bg-surface dark:bg-dark-surface p-3.5 border border-ink/8 dark:border-white/10 shadow-(--shadow-soft) hover:border-flame/50 hover:-translate-y-0.5 transition"
            >
              <p className="font-display text-sm font-bold text-ink dark:text-dark-text group-hover:text-flame-text dark:group-hover:text-flame-dark">
                {cat.label}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-muted dark:text-dark-muted">
                {cat.note}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Popular Restaurants */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
              Popular Kitchens
            </h2>
            <p className="mt-1 text-sm text-muted dark:text-dark-muted">
              Editorially selected kitchens with demo ratings and delivery estimates.
            </p>
          </div>
          <Link
            to="/discover"
            className="inline-flex items-center gap-1 text-sm font-semibold text-flame-text dark:text-flame-dark hover:underline shrink-0"
          >
            See all 16
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* 4. Trending Dishes */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
              Trending Plates
            </h2>
            <p className="mt-1 text-sm text-muted dark:text-dark-muted">
              Most-ordered signature dishes across our demo kitchens.
            </p>
          </div>
          <Link
            to="/taste-explorer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-flame-text dark:text-flame-dark hover:underline shrink-0"
          >
            Filter by taste
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trendingDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      {/* 5. Curated Collections */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
          Curated Collections
        </h2>
        <p className="mt-1 text-sm text-muted dark:text-dark-muted">
          Themed dining trails built around regional craft.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.name}
              to={`/discover?collection=${encodeURIComponent(col.name)}`}
              className="group flex flex-col justify-between rounded-[18px] bg-surface dark:bg-dark-surface p-5 border border-ink/8 dark:border-white/10 shadow-(--shadow-soft) hover:shadow-(--shadow-card) transition"
            >
              <div>
                <span className="inline-block rounded-full bg-sage/20 px-2.5 py-0.5 text-[11px] font-semibold text-sage-dark dark:text-sage">
                  {col.count}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-ink dark:text-dark-text group-hover:text-flame-text dark:group-hover:text-flame-dark transition-colors">
                  {col.name}
                </h3>
                <p className="mt-1.5 text-sm text-muted dark:text-dark-muted">{col.subtitle}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-flame-text dark:text-flame-dark">
                Explore trail
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Demo Offers */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-surface dark:bg-dark-surface p-6 sm:p-8 border border-ink/8 dark:border-white/10 shadow-(--shadow-card)">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
                Demo Offers · Click to Copy
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
                Studio Savings
              </h2>
            </div>
            <p className="text-xs text-muted dark:text-dark-muted">
              Sample promotional rules validated live in your cart.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {activeCoupons.map((coupon) => (
              <div
                key={coupon.code}
                className="flex flex-col justify-between rounded-[14px] bg-cream dark:bg-dark-elevated p-4 border border-ink/8 dark:border-white/10"
              >
                <div>
                  <span className="inline-block rounded-[8px] bg-flame px-2.5 py-1 font-mono text-xs font-bold text-ink">
                    {coupon.code}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-ink dark:text-dark-text">
                    {coupon.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted dark:text-dark-muted">
                    {coupon.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCoupon(coupon.code)}
                  className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface text-xs font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10 transition"
                >
                  {copiedCode === coupon.code ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage-dark dark:text-sage" aria-hidden="true" />
                      Copied {coupon.code}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy code
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Seasonal Editorial Spotlight */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-ink text-cream dark:bg-dark-surface dark:border dark:border-white/10 lg:grid-cols-12">
          <div className="p-8 sm:p-10 lg:col-span-7 flex flex-col justify-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-flame-dark">
              Seasonal Feature · Winter Harvest
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Heirloom Millets, Nolen Gur &amp; Slow-Simmered Warmth
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-cream/80 dark:text-dark-muted">
              From Bengal’s date-palm jaggery rosogolla to foxtail millet harvest bowls and red-carrot halwa tarts, explore plates crafted for cooler evenings.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/mood"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-sm font-semibold text-ink hover:brightness-95 transition"
              >
                Explore Comfort Mood
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/discover?veg=true"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-sm font-semibold text-cream hover:bg-white/10 transition"
              >
                Pure Veg Selection
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/images/restaurants/r11.svg"
              alt="Millet and Meadow seasonal harvest bowl"
              width={600}
              height={400}
              loading="lazy"
              className="h-full w-full object-cover min-h-[240px]"
            />
          </div>
        </div>
      </section>

      {/* 8. Sample Testimonials */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
            Guest Notes
          </h2>
          <span className="text-xs font-medium text-muted dark:text-dark-muted">
            Sample testimonials · Demo data
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="rounded-[18px] bg-surface dark:bg-dark-surface p-6 border border-ink/8 dark:border-white/10 shadow-(--shadow-soft)"
            >
              <p className="font-display text-base leading-relaxed text-ink dark:text-dark-text">
                “{item.quote}”
              </p>
              <footer className="mt-4 text-xs font-semibold text-muted dark:text-dark-muted">
                {item.author} · {item.city}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
