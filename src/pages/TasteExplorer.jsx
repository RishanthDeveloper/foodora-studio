import { useMemo, useState } from 'react';
import { Minus, Plus, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { DISHES } from '../data/dishes';
import { RESTAURANTS, getRestaurantById } from '../data/restaurants';
import { DishCard } from '../components/food/DishCard';
import { DishModal } from '../components/food/DishModal';

const ALL_CUISINES = Array.from(
  new Set(RESTAURANTS.flatMap((r) => r.cuisines))
).sort();

const LEVEL_LABELS = ['None (0)', 'Mild (1)', 'Medium (2)', 'Bold (3)'];

function TasteSlider({ id, label, value, onChange }) {
  return (
    <div className="rounded-[16px] bg-cream dark:bg-dark-elevated p-4 border border-ink/8 dark:border-white/10">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="font-display text-sm font-bold text-ink dark:text-dark-text">
          {label}
        </label>
        <span className="text-xs font-semibold text-flame-text dark:text-flame-dark">
          {value === null ? 'Any' : LEVEL_LABELS[value]}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(value === null ? 0 : Math.max(0, value - 1))}
          aria-label={`Decrease ${label}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>

        <input
          id={id}
          type="range"
          min={0}
          max={3}
          step={1}
          value={value === null ? 1 : value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={value === null ? 'Any' : LEVEL_LABELS[value]}
          className="w-full accent-flame cursor-pointer"
        />

        <button
          type="button"
          onClick={() => onChange(value === null ? 1 : Math.min(3, value + 1))}
          aria-label={`Increase ${label}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2 flex justify-end">
        <button
          type="button"
          onClick={() => onChange(value === null ? 1 : null)}
          className="text-[11px] font-semibold text-muted dark:text-dark-muted hover:text-ink dark:hover:text-dark-text underline"
        >
          {value === null ? 'Enable exact match' : 'Set to Any'}
        </button>
      </div>
    </div>
  );
}

export default function TasteExplorer() {
  const [spice, setSpice] = useState(null);
  const [sweetness, setSweetness] = useState(null);
  const [richness, setRichness] = useState(null);
  const [cuisine, setCuisine] = useState('');
  const [diet, setDiet] = useState('all'); // all | veg | non-veg
  const [maxPrice, setMaxPrice] = useState(0);
  const [minPopularity, setMinPopularity] = useState(0);
  const [selectedDish, setSelectedDish] = useState(null);

  const resetAll = () => {
    setSpice(null);
    setSweetness(null);
    setRichness(null);
    setCuisine('');
    setDiet('all');
    setMaxPrice(0);
    setMinPopularity(0);
  };

  const matchedDishes = useMemo(() => {
    return DISHES.filter((dish) => {
      if (spice !== null && dish.spiceLevel !== spice) return false;
      if (sweetness !== null && dish.sweetness !== sweetness) return false;
      if (richness !== null && dish.richness !== richness) return false;
      if (diet === 'veg' && !dish.isVeg) return false;
      if (diet === 'non-veg' && dish.isVeg) return false;
      if (maxPrice > 0 && dish.price > maxPrice) return false;
      if (minPopularity > 0 && dish.popularityScore < minPopularity) return false;
      if (cuisine) {
        const rest = getRestaurantById(dish.restaurantId);
        if (!rest || !rest.cuisines.includes(cuisine)) return false;
      }
      return true;
    }).sort((a, b) => b.popularityScore - a.popularityScore);
  }, [spice, sweetness, richness, cuisine, diet, maxPrice, minPopularity]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
            Rule-Based Flavour Matrix
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
            Taste Explorer
          </h1>
          <p className="mt-1 text-sm text-muted dark:text-dark-muted">
            Dial in spice, sweetness, and richness using sliders, +/- buttons, or arrow keys.
          </p>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-ink/15 dark:border-white/15 px-4 text-xs font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset All
        </button>
      </div>

      {/* Controls */}
      <div className="mt-6 rounded-[24px] bg-surface dark:bg-dark-surface p-5 sm:p-6 border border-ink/8 dark:border-white/10 shadow-(--shadow-card)">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <TasteSlider id="slider-spice" label="Spice Level" value={spice} onChange={setSpice} />
          <TasteSlider id="slider-sweetness" label="Sweetness" value={sweetness} onChange={setSweetness} />
          <TasteSlider id="slider-richness" label="Richness" value={richness} onChange={setRichness} />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 border-t border-ink/8 dark:border-white/10 pt-5">
          <div>
            <label htmlFor="taste-cuisine" className="block text-xs font-semibold text-muted dark:text-dark-muted">
              Cuisine
            </label>
            <select
              id="taste-cuisine"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="mt-1 h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
            >
              <option value="">All Cuisines</option>
              {ALL_CUISINES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="taste-diet" className="block text-xs font-semibold text-muted dark:text-dark-muted">
              Dietary Preference
            </label>
            <select
              id="taste-diet"
              value={diet}
              onChange={(e) => setDiet(e.target.value)}
              className="mt-1 h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
            >
              <option value="all">All (Veg &amp; Non-Veg)</option>
              <option value="veg">Veg Only</option>
              <option value="non-veg">Non-Veg Only</option>
            </select>
          </div>

          <div>
            <label htmlFor="taste-price" className="block text-xs font-semibold text-muted dark:text-dark-muted">
              Max Price
            </label>
            <select
              id="taste-price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-1 h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
            >
              <option value={0}>Any Price</option>
              <option value={200}>Up to ₹200</option>
              <option value={350}>Up to ₹350</option>
              <option value={500}>Up to ₹500</option>
            </select>
          </div>

          <div>
            <label htmlFor="taste-pop" className="block text-xs font-semibold text-muted dark:text-dark-muted">
              Popularity
            </label>
            <select
              id="taste-pop"
              value={minPopularity}
              onChange={(e) => setMinPopularity(Number(e.target.value))}
              className="mt-1 h-11 w-full rounded-full border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
            >
              <option value={0}>All Dishes</option>
              <option value={88}>Popular (88%+)</option>
              <option value={93}>Top Signatures (93%+)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Live Results */}
      <div className="mt-8">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-flame-text dark:text-flame-dark" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
            Matching Plates ({matchedDishes.length})
          </h2>
        </div>

        {matchedDishes.length === 0 ? (
          <div className="mt-5 rounded-[24px] bg-surface dark:bg-dark-surface p-10 text-center border border-ink/8 dark:border-white/10">
            <h3 className="font-display text-xl font-bold text-ink dark:text-dark-text">
              No dishes match that exact flavour combination
            </h3>
            <p className="mt-2 text-sm text-muted dark:text-dark-muted">
              Try setting one of the taste sliders back to “Any” or increasing the max price.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-flame px-6 text-sm font-semibold text-ink"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matchedDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} onCustomize={setSelectedDish} />
            ))}
          </div>
        )}
      </div>

      <DishModal
        dish={selectedDish}
        open={Boolean(selectedDish)}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}
