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
  { label: 'Filter Coffee & Tiffin', note: 'Idli, Pongal & Brass Kaapi' },
  { label: 'Chettinad', note: 'Karaikudi Masala & Pepper' },
  { label: 'Madurai Non-Veg', note: 'Kothu Parotta & Kari Dosa' },
  { label: 'Kongu', note: 'Pallipalayam & Arisi Paruppu' },
  { label: 'Ambur Biryani', note: 'Seeraga Samba Handis' },
  { label: 'Coastal Seafood', note: 'Vanjaram & Meen Kuzhambu' },
  { label: 'Banana Leaf Meals', note: '14-Item Tamil Virundhu' },
  { label: 'Tirunelveli', note: 'Wheat Halwa & Sodhi' },
];

const COLLECTIONS = [
  {
    name: 'Madurai Night Kitchens',
    subtitle: "Madurai's best late-night kothu parotta, kari dosa, bun parotta & salna.",
    count: '3 Kitchens',
    image: '/images/photos/kothu-parotta.webp',
  },
  {
    name: 'Seeraga Samba Biryanis',
    subtitle: 'Wood-fired Ambur and Dindigul short-grain biryanis with brinjal thokku.',
    count: '2 Kitchens',
    image: '/images/photos/mutton-biryani.webp',
  },
  {
    name: 'Coromandel Coast',
    subtitle: 'Tawa-seared vanjaram fry, prawn thokku & tangy meen kuzhambu.',
    count: '2 Kitchens',
    image: '/images/photos/fish-fry.webp',
  },
  {
    name: 'Pure Veg Virundhu',
    subtitle: 'Mylapore tiffins, Srirangam banana leaf meals & Coimbatore millet bowls.',
    count: '5 Kitchens',
    image: '/images/photos/banana-leaf-meals.webp',
  },
];

const SAMPLE_TESTIMONIALS = [
  {
    quote:
      'Found Vaigai Kari Virundhu at 11 PM in Madurai — the kothu parotta and mutton salna arrived piping hot.',
    author: 'Kavya N.',
    city: 'Madurai',
  },
  {
    quote:
      'Seeing delivery fee, 5% GST, and CRAVE20 discount right inside the cart makes ordering straightforward.',
    author: 'Arjun V.',
    city: 'Chennai',
  },
  {
    quote:
      'Taste Explorer matched my mild-spice craving to Kongu arisi paruppu sadam in two clicks.',
    author: 'Divya S.',
    city: 'Coimbatore',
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
            y: 20,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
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
    <div ref={rootRef} className="pb-14">
      {/* 1. Asymmetric Editorial Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-turmeric/40 bg-turmeric/15 px-3.5 py-1.5 text-xs font-semibold text-turmeric-ink dark:text-turmeric">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{timeOffer.badge} · {selectedCity} (Demo)</span>
            </div>

            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] text-ink dark:text-dark-text">
              Discover. Crave.{' '}
              <span className="text-flame-text dark:text-flame-dark">Experience.</span>
            </h1>

            <p className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-muted dark:text-dark-muted">
              From Mylapore brass filter coffee and Madurai late-night kothu parotta to wood-fired Ambur biryani across {selectedCity} and Tamil Nadu.
            </p>

            {/* Quick Search */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center max-w-lg"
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
                  placeholder="Search kothu parotta, ghee roast, biryani..."
                  className="h-12 w-full rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface pl-11 pr-4 text-sm text-ink dark:text-dark-text placeholder:text-muted dark:placeholder:text-dark-muted"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-flame px-6 text-sm font-semibold text-ink hover:brightness-95 transition"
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
                Browse 16 Kitchens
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
                <Sparkles className="h-4 w-4 text-chilli dark:text-chilli-light" aria-hidden="true" />
                Food Mood
              </Link>
            </div>
          </div>

          {/* Editorial Hero Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] bg-surface dark:bg-dark-surface border border-ink/12 dark:border-white/12 shadow-(--shadow-card)">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="/images/photos/banana-leaf-meals.webp"
                  alt="Traditional Tamil banana leaf virundhu meal with rice, sambar, and sides"
                  width={900}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-chilli dark:text-chilli-light">
                    Time-Aware Demo Offer · {timeOffer.window}
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-ink dark:text-dark-text">
                    {timeOffer.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCoupon(timeOffer.code)}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-flame px-4 text-xs font-bold text-ink hover:brightness-95 transition"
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
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 border-t border-ink/8 dark:border-white/8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
              Explore by Tamil Nadu Region
            </h2>
            <p className="mt-1 text-sm text-muted dark:text-dark-muted">
              From Mylapore tiffin counters to Kongu and Chettinad kitchens.
            </p>
          </div>
          <Link
            to="/discover"
            className="text-sm font-semibold text-flame-text dark:text-flame-dark hover:underline shrink-0"
          >
            View all
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
          {CUISINE_CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              to={`/discover?cuisine=${encodeURIComponent(cat.label)}`}
              className="group rounded-[14px] bg-surface dark:bg-dark-surface p-4 border border-ink/10 dark:border-white/10 hover:border-flame transition"
            >
              <p className="font-display text-base font-bold text-ink dark:text-dark-text group-hover:text-flame-text dark:group-hover:text-flame-dark">
                {cat.label}
              </p>
              <p className="mt-1 text-xs text-muted dark:text-dark-muted">
                {cat.note}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Popular Restaurants */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
              Featured Kitchens
            </h2>
            <p className="mt-1 text-sm text-muted dark:text-dark-muted">
              Chennai, Madurai, Coimbatore &amp; Vellore favourites (demo ratings).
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

      {/* 4. Asymmetric Curated Collections */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-dark-text">
          Curated Dining Trails
        </h2>
        <p className="mt-1 text-sm text-muted dark:text-dark-muted">
          Editorial collections built around Tamil Nadu craft.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Lead Large Card */}
          <Link
            to={`/discover?collection=${encodeURIComponent(COLLECTIONS[0].name)}`}
            className="group lg:col-span-6 flex flex-col overflow-hidden rounded-[18px] bg-surface dark:bg-dark-surface border border-ink/10 dark:border-white/10 shadow-(--shadow-soft) hover:shadow-(--shadow-card) transition"
          >
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={COLLECTIONS[0].image}
                alt={COLLECTIONS[0].name}
                width={900}
                height={600}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="inline-block rounded-full bg-chilli/12 px-2.5 py-0.5 text-xs font-semibold text-chilli dark:text-chilli-light">
                  {COLLECTIONS[0].count}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink dark:text-dark-text group-hover:text-flame-text dark:group-hover:text-flame-dark">
                  {COLLECTIONS[0].name}
                </h3>
                <p className="mt-1.5 text-sm text-muted dark:text-dark-muted">
                  {COLLECTIONS[0].subtitle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-flame-text dark:text-flame-dark">
                Explore trail
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* 3 Stacked/Compact Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {COLLECTIONS.slice(1).map((col) => (
              <Link
                key={col.name}
                to={`/discover?collection=${encodeURIComponent(col.name)}`}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-[16px] bg-surface dark:bg-dark-surface border border-ink/10 dark:border-white/10 shadow-(--shadow-soft) hover:shadow-(--shadow-card) transition"
              >
                <div className="sm:w-44 shrink-0 aspect-[3/2] sm:aspect-auto overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.name}
                    width={900}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sage-dark dark:text-sage">
                    {col.count}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink dark:text-dark-text group-hover:text-flame-text dark:group-hover:text-flame-dark">
                    {col.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted dark:text-dark-muted">
                    {col.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trending Dishes */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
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

      {/* 6. Demo Offers */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[20px] bg-surface dark:bg-dark-surface p-6 sm:p-8 border border-ink/10 dark:border-white/10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-flame-text dark:text-flame-dark">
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
                className="flex flex-col justify-between rounded-[14px] bg-cream dark:bg-dark-elevated p-4 border border-ink/10 dark:border-white/10"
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
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[20px] bg-ink text-cream dark:bg-dark-surface dark:border dark:border-white/10 lg:grid-cols-12">
          <div className="p-8 sm:p-10 lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-turmeric">
              Seasonal Feature · Tamil Heritage
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Tirunelveli Halwa, Thinai Millets &amp; Brass Filter Kaapi
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-cream/80 dark:text-dark-muted">
              From slow-stirred samba wheat halwa in Palayamkottai to foxtail millet harvest bowls in Coimbatore, explore plates rooted in Tamil kitchens.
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
          <div className="lg:col-span-6 aspect-[16/9] lg:aspect-auto">
            <img
              src="/images/photos/filter-coffee.webp"
              alt="Frothy South Indian filter coffee in brass davara and tumbler"
              width={900}
              height={600}
              loading="lazy"
              className="h-full w-full object-cover min-h-[260px]"
            />
          </div>
        </div>
      </section>

      {/* 8. Sample Testimonials */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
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
              className="rounded-[16px] bg-surface dark:bg-dark-surface p-6 border border-ink/10 dark:border-white/10"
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
