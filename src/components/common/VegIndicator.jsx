export function VegIndicator({ isVeg, className = '' }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[4px] border ${
        isVeg ? 'border-sage-dark dark:border-sage' : 'border-flame-text dark:border-flame-dark'
      } ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? 'bg-sage-dark dark:bg-sage' : 'bg-flame-text dark:bg-flame-dark'
        }`}
      />
    </span>
  );
}
