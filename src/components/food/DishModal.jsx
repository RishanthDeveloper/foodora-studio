import { useEffect, useRef, useState } from 'react';
import { X, Plus, Minus, Flame } from 'lucide-react';
import { VegIndicator } from '../common/VegIndicator';
import { calculateItemUnitPrice, formatINR } from '../../utils/pricing';
import { useCartStore } from '../../store/cartStore';
import { useUiStore } from '../../store/uiStore';

function DishModalContent({ dish, onClose, initialCartItem }) {
  const addItem = useCartStore((s) => s.addItem);
  const updateItemCustomization = useCartStore((s) => s.updateItemCustomization);
  const addToast = useUiStore((s) => s.addToast);

  const [selectedSizeId, setSelectedSizeId] = useState(
    initialCartItem?.selectedSizeId || dish.sizeOptions?.[0]?.id || 'regular'
  );
  const [selectedAddOnIds, setSelectedAddOnIds] = useState(
    initialCartItem?.selectedAddOnIds || []
  );
  const [instructions, setInstructions] = useState(initialCartItem?.instructions || '');
  const [quantity, setQuantity] = useState(initialCartItem?.quantity || 1);

  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const unitPrice = calculateItemUnitPrice(dish, selectedSizeId, selectedAddOnIds);
  const liveTotal = unitPrice * quantity;

  const toggleAddOn = (addOnId) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(addOnId) ? prev.filter((id) => id !== addOnId) : [...prev, addOnId]
    );
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (initialCartItem) {
      updateItemCustomization(initialCartItem.cartItemId, dish, {
        sizeId: selectedSizeId,
        addOnIds: selectedAddOnIds,
        instructions,
      });
      addToast({
        title: 'Customization updated',
        message: `${dish.name} · ${formatINR(unitPrice)} each`,
        type: 'success',
        duration: 2400,
      });
    } else {
      const res = addItem(dish, {
        sizeId: selectedSizeId,
        addOnIds: selectedAddOnIds,
        instructions,
        quantity,
      });
      addToast({
        title: res.replacedRestaurant ? 'Started fresh cart' : 'Added to cart',
        message: `${quantity}× ${dish.name} · ${formatINR(liveTotal)}`,
        type: 'success',
        duration: 2400,
      });
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/60 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <form
        ref={dialogRef}
        onSubmit={handleConfirm}
        className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[24px] sm:rounded-[24px] bg-surface dark:bg-dark-surface shadow-(--shadow-float) border border-ink/10 dark:border-white/10"
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink/8 dark:border-white/10 p-5">
          <div>
            <div className="flex items-center gap-2">
              <VegIndicator isVeg={dish.isVeg} />
              <span className="text-xs font-medium text-muted dark:text-dark-muted">
                {dish.categories.join(' · ')}
              </span>
              {dish.spiceLevel > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-flame-text dark:text-flame-dark">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Spice {dish.spiceLevel}/3
                </span>
              )}
            </div>
            <h2
              id="dish-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-ink dark:text-dark-text"
            >
              {dish.name}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close dish customization"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream dark:bg-dark-elevated text-ink dark:text-dark-text hover:bg-ink/10 dark:hover:bg-white/10 transition"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 sm:items-center">
            <img
              src={dish.image}
              alt={dish.name}
              width={600}
              height={400}
              className="aspect-[3/2] w-full rounded-[14px] object-cover sm:col-span-2"
            />
            <div className="sm:col-span-3">
              <p className="text-sm leading-relaxed text-body/90 dark:text-dark-text/85">
                {dish.description}
              </p>
              <p className="mt-2 text-xs text-muted dark:text-dark-muted">
                <span className="font-semibold text-ink dark:text-dark-text">Key ingredients: </span>
                {dish.ingredients.join(', ')}
              </p>
            </div>
          </div>

          {dish.sizeOptions?.length > 0 && (
            <fieldset>
              <legend className="font-display text-base font-bold text-ink dark:text-dark-text">
                Choose Portion Size
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {dish.sizeOptions.map((size) => {
                  const checked = selectedSizeId === size.id;
                  return (
                    <label
                      key={size.id}
                      className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-[14px] border p-3 text-sm transition ${
                        checked
                          ? 'border-flame bg-flame/10 font-semibold text-ink dark:text-dark-text'
                          : 'border-ink/12 dark:border-white/12 bg-cream/60 dark:bg-dark-elevated text-ink dark:text-dark-text'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="dish-size"
                          value={size.id}
                          checked={checked}
                          onChange={() => setSelectedSizeId(size.id)}
                          className="h-4 w-4 accent-flame"
                        />
                        {size.label}
                      </span>
                      <span className="text-xs text-muted dark:text-dark-muted">
                        {size.priceDelta > 0 ? `+${formatINR(size.priceDelta)}` : 'Base'}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}

          {dish.addOns?.length > 0 && (
            <fieldset>
              <legend className="font-display text-base font-bold text-ink dark:text-dark-text">
                Add-ons &amp; Accompaniments
              </legend>
              <div className="mt-2.5 space-y-2">
                {dish.addOns.map((addOn) => {
                  const checked = selectedAddOnIds.includes(addOn.id);
                  return (
                    <label
                      key={addOn.id}
                      className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-[14px] border p-3 text-sm transition ${
                        checked
                          ? 'border-sage bg-sage/12 font-semibold text-ink dark:text-dark-text'
                          : 'border-ink/12 dark:border-white/12 bg-cream/60 dark:bg-dark-elevated text-ink dark:text-dark-text'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddOn(addOn.id)}
                          className="h-4 w-4 accent-sage"
                        />
                        {addOn.label}
                      </span>
                      <span className="text-xs font-semibold text-muted dark:text-dark-muted">
                        +{formatINR(addOn.price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div>
            <label
              htmlFor="dish-instructions"
              className="block font-display text-base font-bold text-ink dark:text-dark-text"
            >
              Kitchen Note (Optional)
            </label>
            <textarea
              id="dish-instructions"
              rows={2}
              maxLength={140}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g., Less oil, pack chutney separately..."
              className="mt-2 w-full rounded-[14px] border border-ink/12 dark:border-white/15 bg-cream dark:bg-dark-elevated p-3 text-sm text-ink dark:text-dark-text"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/8 dark:border-white/10 bg-cream/70 dark:bg-dark-elevated p-4 sm:px-5">
          {!initialCartItem ? (
            <div className="flex items-center gap-2 rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-10 w-10 items-center justify-center rounded-full text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[24px] text-center text-sm font-bold text-ink dark:text-dark-text">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-10 w-10 items-center justify-center rounded-full text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <span className="text-xs font-medium text-muted dark:text-dark-muted">
              Editing item in cart ({quantity}×)
            </span>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[46px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full bg-flame px-6 text-sm font-bold text-ink hover:brightness-95 transition shadow-(--shadow-soft)"
          >
            <span>{initialCartItem ? 'Save Changes' : 'Add to Cart'}</span>
            <span>·</span>
            <span>{formatINR(liveTotal)}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export function DishModal({ dish, open, onClose, initialCartItem = null }) {
  if (!open || !dish) return null;
  const modalKey = `${dish.id}-${initialCartItem?.cartItemId || 'new'}`;
  return (
    <DishModalContent
      key={modalKey}
      dish={dish}
      onClose={onClose}
      initialCartItem={initialCartItem}
    />
  );
}
