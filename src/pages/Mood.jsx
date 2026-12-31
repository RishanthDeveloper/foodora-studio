import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MOODS } from '../data/moods';
import { DISHES } from '../data/dishes';
import { DishCard } from '../components/food/DishCard';
import { DishModal } from '../components/food/DishModal';

export default function Mood() {
  const [selectedMoodId, setSelectedMoodId] = useState(MOODS[0].id);
  const [selectedDish, setSelectedDish] = useState(null);

  const activeMood = MOODS.find((m) => m.id === selectedMoodId) || MOODS[0];

  const matchedDishes = useMemo(() => {
    return DISHES.filter((dish) => activeMood.match(dish))
      .sort((a, b) => b.popularityScore - a.popularityScore)
      .map((dish) => ({
        dish,
        reasons: activeMood.explain(dish),
      }));
  }, [activeMood]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Rule-Based Mood Engine
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
          Food Mood Selector
        </h1>
        <p className="mt-1 text-sm text-muted dark:text-dark-muted">
          Pick one of 7 culinary moods — every result explains the exact rules that matched.
        </p>
      </div>

      {/* 7 Mood Pills */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {MOODS.map((mood) => {
          const active = mood.id === activeMood.id;
          return (
            <button
              key={mood.id}
              type="button"
              onClick={() => setSelectedMoodId(mood.id)}
              aria-pressed={active}
              className={`flex min-h-[76px] flex-col items-start justify-between rounded-[16px] border p-3.5 text-left transition ${
                active
                  ? 'border-flame bg-flame text-ink shadow-(--shadow-soft)'
                  : 'border-ink/10 dark:border-white/12 bg-surface dark:bg-dark-surface text-ink dark:text-dark-text hover:border-flame/50'
              }`}
            >
              <span className="font-display text-base font-bold">{mood.label}</span>
              <span
                className={`mt-1 text-[11px] leading-tight ${
                  active ? 'text-ink/85 font-medium' : 'text-muted dark:text-dark-muted'
                }`}
              >
                {mood.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Mood Banner */}
      <div className="mt-6 rounded-[18px] bg-surface dark:bg-dark-surface p-5 border border-ink/8 dark:border-white/10">
        <h2 className="font-display text-xl font-bold text-ink dark:text-dark-text">
          {activeMood.label} · {matchedDishes.length} matching plates
        </h2>
        <p className="mt-1 text-sm text-muted dark:text-dark-muted">{activeMood.description}</p>
      </div>

      {/* Results with "Why this matched" */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {matchedDishes.map(({ dish, reasons }) => (
          <DishCard
            key={dish.id}
            dish={dish}
            reasonTags={reasons}
            onCustomize={setSelectedDish}
          />
        ))}
      </div>

      <DishModal
        dish={selectedDish}
        open={Boolean(selectedDish)}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}
