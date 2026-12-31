import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Pencil,
  X,
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useUserStore } from '../store/userStore';
import { useUiStore } from '../store/uiStore';
import { getRestaurantById } from '../data/restaurants';
import { getDishById } from '../data/dishes';
import { COUPONS } from '../data/coupons';
import { APP_CONFIG } from '../data/config';
import { calculateCartSummary, calculateItemTotal, formatINR } from '../utils/pricing';
import { VegIndicator } from '../components/common/VegIndicator';
import { DishModal } from '../components/food/DishModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const restaurantId = useCartStore((s) => s.restaurantId);
  const appliedCouponCode = useCartStore((s) => s.appliedCouponCode);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const clearCart = useCartStore((s) => s.clearCart);
  const orders = useUserStore((s) => s.orders);
  const addToast = useUiStore((s) => s.addToast);

  const [couponInput, setCouponInput] = useState(appliedCouponCode || '');
  const [editingCartItem, setEditingCartItem] = useState(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const restaurant = restaurantId ? getRestaurantById(restaurantId) : null;
  const isFirstOrder = orders.length === 0;

  const summary = calculateCartSummary({
    items,
    couponCode: appliedCouponCode,
    restaurant,
    isFirstOrder,
  });

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const clean = couponInput.trim().toUpperCase();
    if (!clean) return;
    applyCoupon(clean);
    const check = calculateCartSummary({
      items,
      couponCode: clean,
      restaurant,
      isFirstOrder,
    });
    if (check.appliedCoupon) {
      addToast({
        title: `Coupon ${clean} applied`,
        message: `Saved ${formatINR(check.discount)} on this order.`,
        type: 'success',
      });
    } else if (check.couponError) {
      addToast({
        title: 'Coupon not applicable',
        message: check.couponError,
        type: 'warning',
      });
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-flame/15 text-flame-text dark:text-flame-dark">
          <ShoppingBag className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-ink dark:text-dark-text">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-muted dark:text-dark-muted">
          Explore curated kitchens and add dishes to see live pricing, GST, and coupon calculations.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/discover"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-semibold text-ink hover:brightness-95 transition"
          >
            Browse Kitchens
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/taste-explorer"
            className="inline-flex min-h-[44px] items-center rounded-full border border-ink/15 dark:border-white/15 px-6 text-sm font-semibold text-ink dark:text-dark-text"
          >
            Open Taste Explorer
          </Link>
        </div>
      </div>
    );
  }

  const editingDish = editingCartItem ? getDishById(editingCartItem.dishId) : null;
  const amountToFreeDelivery = Math.max(0, APP_CONFIG.freeDeliveryThreshold - summary.subtotal);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
            Transparent Pricing · Demo Cart
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
            Your Cart ({summary.itemCount})
          </h1>
          {restaurant && (
            <p className="mt-1 text-sm text-muted dark:text-dark-muted">
              Ordering from{' '}
              <Link
                to={`/restaurant/${restaurant.id}`}
                className="font-semibold text-ink dark:text-dark-text underline"
              >
                {restaurant.name}
              </Link>
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setConfirmClearOpen(true)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/15 dark:border-white/15 px-4 text-xs font-semibold text-muted dark:text-dark-muted hover:text-flame-text dark:hover:text-flame-dark transition"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Clear Cart
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Items */}
        <div className="lg:col-span-7 space-y-4">
          {items.map((item) => (
            <article
              key={item.cartItemId}
              className="flex flex-col sm:flex-row gap-4 rounded-[18px] bg-surface dark:bg-dark-surface p-4 border border-ink/8 dark:border-white/10 shadow-(--shadow-soft)"
            >
              <img
                src={item.image}
                alt={item.name}
                width={600}
                height={400}
                className="h-24 w-36 shrink-0 rounded-[12px] object-cover"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <VegIndicator isVeg={item.isVeg} />
                      <h2 className="font-display text-lg font-bold text-ink dark:text-dark-text">
                        {item.name}
                      </h2>
                    </div>
                    <span className="font-display text-base font-bold text-ink dark:text-dark-text">
                      {formatINR(calculateItemTotal(item))}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-muted dark:text-dark-muted">
                    Portion: {item.selectedSizeLabel}
                    {item.selectedAddOnLabels?.length > 0
                      ? ` · Add-ons: ${item.selectedAddOnLabels.join(', ')}`
                      : ''}
                  </p>
                  {item.instructions && (
                    <p className="mt-1 text-xs italic text-muted dark:text-dark-muted">
                      Note: “{item.instructions}”
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingCartItem(item)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-ink/12 dark:border-white/15 px-3 text-xs font-semibold text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/8"
                    >
                      <Pencil className="h-3 w-3" aria-hidden="true" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.cartItemId)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full px-2.5 text-xs font-semibold text-muted hover:text-flame-text dark:hover:text-flame-dark"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated p-0.5">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.cartItemId, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-[20px] text-center text-xs font-bold text-ink dark:text-dark-text">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.cartItemId, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-ink dark:text-dark-text hover:bg-ink/5 dark:hover:bg-white/10"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Right: Coupons & Bill Breakdown */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Coupons */}
          <div className="rounded-[18px] bg-surface dark:bg-dark-surface p-5 border border-ink/8 dark:border-white/10 shadow-(--shadow-soft)">
            <h2 className="font-display text-lg font-bold text-ink dark:text-dark-text flex items-center gap-2">
              <Tag className="h-4 w-4 text-flame-text dark:text-flame-dark" aria-hidden="true" />
              Apply Demo Coupon
            </h2>

            <form onSubmit={handleApplyCoupon} className="mt-3 flex gap-2">
              <label htmlFor="coupon-input" className="sr-only">
                Coupon code
              </label>
              <input
                id="coupon-input"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Enter code (e.g. CRAVE20)"
                className="h-11 min-w-0 flex-1 rounded-full border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 font-mono text-sm uppercase text-ink dark:text-dark-text"
              />
              <button
                type="submit"
                className="min-h-[44px] shrink-0 rounded-full bg-ink px-4 sm:px-5 text-xs font-semibold text-cream dark:bg-dark-text dark:text-ink hover:opacity-90 transition"
              >
                Apply
              </button>
            </form>

            {summary.couponError && (
              <p role="alert" className="mt-2.5 text-xs font-medium text-flame-text dark:text-flame-dark">
                {summary.couponError}
              </p>
            )}

            {summary.appliedCoupon && (
              <div className="mt-3 flex items-center justify-between rounded-[12px] bg-sage/15 px-3.5 py-2.5 text-xs text-sage-dark dark:text-sage">
                <span>
                  <strong>{summary.appliedCoupon.code}</strong> applied (−{formatINR(summary.discount)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    removeCoupon();
                    setCouponInput('');
                  }}
                  aria-label="Remove coupon"
                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-ink/10"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {COUPONS.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => {
                    setCouponInput(c.code);
                    applyCoupon(c.code);
                  }}
                  className="rounded-full border border-ink/12 dark:border-white/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink dark:text-dark-text hover:border-flame transition"
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          {/* Bill Summary */}
          <div className="rounded-[18px] bg-surface dark:bg-dark-surface p-5 border border-ink/8 dark:border-white/10 shadow-(--shadow-card)">
            <h2 className="font-display text-lg font-bold text-ink dark:text-dark-text">
              Bill Summary
            </h2>

            {amountToFreeDelivery > 0 ? (
              <p className="mt-2 rounded-[10px] bg-cream dark:bg-dark-elevated px-3 py-2 text-xs text-muted dark:text-dark-muted">
                Add <strong>{formatINR(amountToFreeDelivery)}</strong> more for free delivery.
              </p>
            ) : (
              <p className="mt-2 rounded-[10px] bg-sage/15 px-3 py-2 text-xs font-semibold text-sage-dark dark:text-sage">
                Free delivery unlocked on orders above {formatINR(APP_CONFIG.freeDeliveryThreshold)}!
              </p>
            )}

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted dark:text-dark-muted">Item Subtotal</dt>
                <dd className="font-medium text-ink dark:text-dark-text">{formatINR(summary.subtotal)}</dd>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between text-sage-dark dark:text-sage">
                  <dt>Coupon Discount ({summary.appliedCoupon?.code})</dt>
                  <dd className="font-semibold">−{formatINR(summary.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-muted dark:text-dark-muted">Delivery Fee</dt>
                <dd className="font-medium text-ink dark:text-dark-text">
                  {summary.deliveryFee === 0 ? 'FREE' : formatINR(summary.deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted dark:text-dark-muted">{APP_CONFIG.gstLabel}</dt>
                <dd className="font-medium text-ink dark:text-dark-text">{formatINR(summary.tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-ink/10 dark:border-white/10 pt-3 text-base font-bold text-ink dark:text-dark-text">
                <dt>Total Payable</dt>
                <dd className="font-display text-xl">{formatINR(summary.total)}</dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-flame px-6 text-sm font-bold text-ink hover:brightness-95 transition shadow-(--shadow-soft)"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>

      <DishModal
        dish={editingDish}
        open={Boolean(editingCartItem && editingDish)}
        initialCartItem={editingCartItem}
        onClose={() => setEditingCartItem(null)}
      />

      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear your cart?"
        message="This will remove all items and any applied coupon from your current cart."
        confirmLabel="Clear Cart"
        onConfirm={() => {
          clearCart();
          setConfirmClearOpen(false);
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
}
