import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Clock,
  Heart,
  MapPin,
  Plus,
  RotateCcw,
  Settings,
  Sun,
  Moon,
  Trash2,
} from 'lucide-react';
import { useUserStore } from '../store/userStore';
import { useUiStore } from '../store/uiStore';
import { useCartStore } from '../store/cartStore';
import { getRestaurantById } from '../data/restaurants';
import { getDishById } from '../data/dishes';
import { RestaurantCard } from '../components/restaurant/RestaurantCard';
import { DishCard } from '../components/food/DishCard';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { formatINR } from '../utils/pricing';

export default function Profile() {
  const navigate = useNavigate();
  const favRestIds = useUserStore((s) => s.favouriteRestaurantIds);
  const favDishIds = useUserStore((s) => s.favouriteDishIds);
  const recentlyViewedIds = useUserStore((s) => s.recentlyViewedIds);
  const savedAddresses = useUserStore((s) => s.savedAddresses);
  const orders = useUserStore((s) => s.orders);
  const preferences = useUserStore((s) => s.preferences);
  const addAddress = useUserStore((s) => s.addAddress);
  const removeAddress = useUserStore((s) => s.removeAddress);
  const setDefaultAddress = useUserStore((s) => s.setDefaultAddress);
  const updatePreferences = useUserStore((s) => s.updatePreferences);

  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const addToast = useUiStore((s) => s.addToast);

  const clearCart = useCartStore((s) => s.clearCart);
  const addItem = useCartStore((s) => s.addItem);

  const [showAddrForm, setShowAddrForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    line1: '',
    city: 'Bengaluru',
    pincode: '',
  });
  const [addrError, setAddrError] = useState('');
  const [deleteAddrId, setDeleteAddrId] = useState(null);

  const favRestaurants = favRestIds.map((id) => getRestaurantById(id)).filter(Boolean);
  const favDishes = favDishIds.map((id) => getDishById(id)).filter(Boolean);
  const recentRestaurants = recentlyViewedIds.map((id) => getRestaurantById(id)).filter(Boolean);

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (newAddr.line1.trim().length < 6 || !/^\d{6}$/.test(newAddr.pincode.trim())) {
      setAddrError('Enter a valid street address and 6-digit pincode.');
      return;
    }
    setAddrError('');
    addAddress({ ...newAddr, isDefault: savedAddresses.length === 0 });
    setNewAddr({ label: 'Home', line1: '', city: 'Bengaluru', pincode: '' });
    setShowAddrForm(false);
    addToast({ title: 'Address added', type: 'success', duration: 2000 });
  };

  const handleReorder = (order) => {
    clearCart();
    (order.items || []).forEach((item) => {
      const dish = getDishById(item.dishId);
      if (dish) {
        addItem(dish, {
          sizeId: item.selectedSizeId,
          addOnIds: item.selectedAddOnIds || [],
          instructions: item.instructions || '',
          quantity: item.quantity || 1,
        });
      }
    });
    addToast({
      title: 'Order loaded into cart',
      message: `${order.restaurantName}`,
      type: 'success',
    });
    navigate('/cart');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
          Local Storage Profile · No Account Needed
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
          Your Studio Space
        </h1>
        <p className="mt-1 text-sm text-muted dark:text-dark-muted">
          Saved kitchens, favourite dishes, demo order history, addresses, and preferences.
        </p>
      </div>

      {/* Preferences & Theme */}
      <section className="rounded-[24px] bg-surface dark:bg-dark-surface p-6 border border-ink/8 dark:border-white/10 shadow-(--shadow-soft)">
        <h2 className="font-display text-xl font-bold text-ink dark:text-dark-text flex items-center gap-2">
          <Settings className="h-5 w-5 text-flame-text dark:text-flame-dark" aria-hidden="true" />
          Preferences &amp; Appearance
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center justify-between rounded-[14px] bg-cream dark:bg-dark-elevated p-4">
            <div>
              <p className="text-sm font-semibold text-ink dark:text-dark-text">Theme</p>
              <p className="text-xs text-muted dark:text-dark-muted">
                {theme === 'dark' ? 'Dark studio' : 'Warm cream'}
              </p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-4 text-xs font-semibold text-ink dark:text-dark-text"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
              Switch
            </button>
          </div>

          <div className="flex items-center justify-between rounded-[14px] bg-cream dark:bg-dark-elevated p-4">
            <div>
              <p className="text-sm font-semibold text-ink dark:text-dark-text">Pure Veg Preference</p>
              <p className="text-xs text-muted dark:text-dark-muted">Highlight vegetarian plates</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.vegOnly}
              onClick={() => updatePreferences({ vegOnly: !preferences.vegOnly })}
              className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition ${
                preferences.vegOnly
                  ? 'bg-sage text-ink'
                  : 'border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface text-ink dark:text-dark-text'
              }`}
            >
              {preferences.vegOnly ? 'On' : 'Off'}
            </button>
          </div>

          <div className="flex items-center justify-between rounded-[14px] bg-cream dark:bg-dark-elevated p-4">
            <div>
              <label htmlFor="pref-spice" className="text-sm font-semibold text-ink dark:text-dark-text">
                Spice Tolerance
              </label>
              <p className="text-xs text-muted dark:text-dark-muted">Preferred heat level</p>
            </div>
            <select
              id="pref-spice"
              value={preferences.spiceTolerance}
              onChange={(e) => updatePreferences({ spiceTolerance: Number(e.target.value) })}
              className="min-h-[40px] rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-3.5 py-1 text-xs font-semibold leading-normal text-ink dark:text-dark-text"
            >
              <option value={0}>Mild (0)</option>
              <option value={1}>Gentle (1)</option>
              <option value={2}>Medium (2)</option>
              <option value={3}>Fiery (3)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Demo Order History */}
      <section>
        <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text flex items-center gap-2">
          <Clock className="h-5 w-5 text-flame-text dark:text-flame-dark" aria-hidden="true" />
          Demo Order History ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <div className="mt-4 rounded-[18px] bg-surface dark:bg-dark-surface p-6 border border-ink/8 dark:border-white/10 text-sm text-muted dark:text-dark-muted">
            No demo orders placed yet. Complete a guest checkout to see your history and one-click reorder here.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {orders.map((order) => (
              <article
                key={order.id}
                className="rounded-[18px] bg-surface dark:bg-dark-surface p-5 border border-ink/8 dark:border-white/10 shadow-(--shadow-soft)"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-bold text-flame-text dark:text-flame-dark">
                      {order.id}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-ink dark:text-dark-text">
                      {order.restaurantName}
                    </h3>
                  </div>
                  <span className="font-display text-base font-bold text-ink dark:text-dark-text">
                    {formatINR(order.summary?.total || 0)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted dark:text-dark-muted">
                  {(order.items || []).map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleReorder(order)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-flame px-4 text-xs font-semibold text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reorder
                  </button>
                  <Link
                    to={`/tracking/${order.id}`}
                    className="inline-flex min-h-[38px] items-center rounded-full border border-ink/15 dark:border-white/15 px-4 text-xs font-semibold text-ink dark:text-dark-text"
                  >
                    Track Simulation
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Saved Addresses */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text flex items-center gap-2">
            <MapPin className="h-5 w-5 text-flame-text dark:text-flame-dark" aria-hidden="true" />
            Saved Addresses ({savedAddresses.length})
          </h2>
          <button
            type="button"
            onClick={() => setShowAddrForm((v) => !v)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-4 text-xs font-semibold text-ink dark:text-dark-text"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {showAddrForm ? 'Close Form' : 'Add Address'}
          </button>
        </div>

        {showAddrForm && (
          <form
            onSubmit={handleAddAddress}
            className="mt-4 rounded-[18px] bg-surface dark:bg-dark-surface p-5 border border-ink/8 dark:border-white/10 space-y-3 max-w-xl"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={newAddr.label}
                onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                placeholder="Label (Home, Work)"
                aria-label="Address label"
                className="h-10 rounded-[10px] border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3 text-sm"
              />
              <input
                type="text"
                value={newAddr.city}
                onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                placeholder="City"
                aria-label="City"
                className="h-10 rounded-[10px] border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3 text-sm"
              />
            </div>
            <input
              type="text"
              value={newAddr.line1}
              onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
              placeholder="Street & building"
              aria-label="Street and building"
              className="h-10 w-full rounded-[10px] border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3 text-sm"
            />
            <input
              type="text"
              value={newAddr.pincode}
              onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
              placeholder="6-digit pincode"
              aria-label="Pincode"
              className="h-10 w-full max-w-xs rounded-[10px] border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3 text-sm"
            />
            {addrError && (
              <p role="alert" className="text-xs text-flame-text dark:text-flame-dark">
                {addrError}
              </p>
            )}
            <div>
              <button
                type="submit"
                className="min-h-[40px] rounded-full bg-flame px-5 text-xs font-semibold text-ink"
              >
                Save Address
              </button>
            </div>
          </form>
        )}

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {savedAddresses.map((addr) => (
            <div
              key={addr.id}
              className="flex flex-col justify-between rounded-[18px] bg-surface dark:bg-dark-surface p-4 border border-ink/8 dark:border-white/10"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-flame-text dark:text-flame-dark">
                    {addr.label}
                  </span>
                  {addr.isDefault && (
                    <span className="rounded-full bg-sage/20 px-2.5 py-0.5 text-[11px] font-semibold text-sage-dark dark:text-sage">
                      Default
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-medium text-ink dark:text-dark-text">{addr.line1}</p>
                <p className="text-xs text-muted dark:text-dark-muted">
                  {addr.city} — {addr.pincode}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-ink/6 dark:border-white/8 pt-3">
                {!addr.isDefault ? (
                  <button
                    type="button"
                    onClick={() => setDefaultAddress(addr.id)}
                    className="text-xs font-semibold text-ink dark:text-dark-text hover:underline"
                  >
                    Set default
                  </button>
                ) : (
                  <span className="text-xs text-muted dark:text-dark-muted">Primary drop pin</span>
                )}
                <button
                  type="button"
                  onClick={() => setDeleteAddrId(addr.id)}
                  aria-label={`Delete ${addr.label} address`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:text-flame-text"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Kitchens */}
      <section>
        <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text flex items-center gap-2">
          <Heart className="h-5 w-5 text-flame-text dark:text-flame-dark" aria-hidden="true" />
          Favourite Kitchens ({favRestaurants.length})
        </h2>
        {favRestaurants.length === 0 ? (
          <p className="mt-3 text-sm text-muted dark:text-dark-muted">No favourite kitchens yet.</p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favRestaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </section>

      {/* Saved Dishes */}
      <section>
        <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
          Favourite Dishes ({favDishes.length})
        </h2>
        {favDishes.length === 0 ? (
          <p className="mt-3 text-sm text-muted dark:text-dark-muted">
            Tap the heart icon on any dish card to save it here.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        )}
      </section>

      {/* Recently Viewed */}
      {recentRestaurants.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
            Recently Viewed Kitchens
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentRestaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        </section>
      )}

      <ConfirmDialog
        open={Boolean(deleteAddrId)}
        title="Delete saved address?"
        message="This address will be removed from your local browser storage."
        confirmLabel="Delete"
        onConfirm={() => {
          removeAddress(deleteAddrId);
          setDeleteAddrId(null);
        }}
        onCancel={() => setDeleteAddrId(null)}
      />
    </div>
  );
}
