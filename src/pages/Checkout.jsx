import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  MapPin,
  Pencil,
  Plus,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useUserStore } from '../store/userStore';
import { useUiStore } from '../store/uiStore';
import { getRestaurantById } from '../data/restaurants';
import { getDishById } from '../data/dishes';
import { APP_CONFIG } from '../data/config';
import { calculateCartSummary, calculateItemTotal, formatINR } from '../utils/pricing';
import { DishModal } from '../components/food/DishModal';

const STEPS = [
  'Customer Info',
  'Delivery Address',
  'Order Summary',
  'Payment Method',
  'Confirmation',
];

export default function Checkout() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const restaurantId = useCartStore((s) => s.restaurantId);
  const appliedCouponCode = useCartStore((s) => s.appliedCouponCode);
  const clearCart = useCartStore((s) => s.clearCart);

  const savedAddresses = useUserStore((s) => s.savedAddresses);
  const addAddress = useUserStore((s) => s.addAddress);
  const orders = useUserStore((s) => s.orders);
  const placeDemoOrder = useUserStore((s) => s.placeDemoOrder);
  const addToast = useUiStore((s) => s.addToast);

  const [step, setStep] = useState(0);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [editingCartItem, setEditingCartItem] = useState(null);

  // Step 1: Customer Info
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [customerErrors, setCustomerErrors] = useState({});

  // Step 2: Address
  const defaultAddr = savedAddresses.find((a) => a.isDefault) || savedAddresses[0];
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddr?.id || '');
  const [showNewAddrForm, setShowNewAddrForm] = useState(savedAddresses.length === 0);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    line1: '',
    city: 'Bengaluru',
    pincode: '',
  });
  const [addrErrors, setAddrErrors] = useState({});

  // Step 4: Payment Method
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('guest@upi');
  const [paymentError, setPaymentError] = useState('');

  const restaurant = restaurantId ? getRestaurantById(restaurantId) : null;
  const summary = calculateCartSummary({
    items,
    couponCode: appliedCouponCode,
    restaurant,
    isFirstOrder: orders.length === 0,
  });

  if (items.length === 0 && !placedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold text-ink dark:text-dark-text">
          Nothing to check out yet
        </h1>
        <p className="mt-2 text-sm text-muted dark:text-dark-muted">
          Add dishes to your cart first to walk through the 5-step guest checkout.
        </p>
        <Link
          to="/discover"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-semibold text-ink"
        >
          Discover Kitchens
        </Link>
      </div>
    );
  }

  const validateCustomer = () => {
    const errs = {};
    if (customer.name.trim().length < 2) {
      errs.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[6-9]\d{9}$/.test(customer.phone.trim())) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      errs.email = 'Enter a valid email address for your demo receipt.';
    }
    setCustomerErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveNewAddress = (e) => {
    e.preventDefault();
    const errs = {};
    if (newAddr.line1.trim().length < 6) {
      errs.line1 = 'Enter your street, building, and area.';
    }
    if (!/^\d{6}$/.test(newAddr.pincode.trim())) {
      errs.pincode = 'Enter a valid 6-digit pincode.';
    }
    setAddrErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const id = addAddress({ ...newAddr, isDefault: true });
    setSelectedAddressId(id);
    setShowNewAddrForm(false);
    setNewAddr({ label: 'Home', line1: '', city: 'Bengaluru', pincode: '' });
    addToast({ title: 'Address saved', type: 'success', duration: 2000 });
  };

  const validateAddressStep = () => {
    if (!selectedAddressId) {
      setAddrErrors({ general: 'Please select or save a delivery address.' });
      return false;
    }
    setAddrErrors({});
    return true;
  };

  const handlePlaceOrder = () => {
    if (paymentMethod === 'upi' && !/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
      setPaymentError('Enter a valid demo UPI ID (e.g., name@upi).');
      return;
    }
    setPaymentError('');

    const chosenAddress = savedAddresses.find((a) => a.id === selectedAddressId) || savedAddresses[0];
    const order = placeDemoOrder({
      restaurantId: restaurant?.id,
      restaurantName: restaurant?.name || 'Foodora Kitchen',
      items,
      summary,
      customer,
      address: chosenAddress,
      paymentMethod,
    });
    setPlacedOrder(order);
    clearCart();
    setStep(4);
    addToast({
      title: `Demo order ${order.id} placed!`,
      message: 'Redirected to confirmation step.',
      type: 'success',
    });
  };

  const editingDish = editingCartItem ? getDishById(editingCartItem.dishId) : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
            Guest Checkout · No Account Required
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-ink dark:text-dark-text">
            Checkout
          </h1>
        </div>
        {step < 4 && (
          <Link
            to="/cart"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-muted dark:text-dark-muted hover:text-ink dark:hover:text-dark-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Cart
          </Link>
        )}
      </div>

      {/* 5-Step Progress Indicator */}
      <nav aria-label="Checkout steps" className="mt-6">
        <ol className="grid grid-cols-5 gap-2">
          {STEPS.map((label, idx) => {
            const active = idx === step;
            const done = idx < step;
            return (
              <li
                key={label}
                className={`rounded-[12px] p-2.5 text-center border text-xs transition ${
                  active
                    ? 'border-flame bg-flame/15 font-bold text-ink dark:text-dark-text'
                    : done
                      ? 'border-sage/50 bg-sage/15 font-semibold text-sage-dark dark:text-sage'
                      : 'border-ink/10 dark:border-white/10 bg-surface dark:bg-dark-surface text-muted dark:text-dark-muted'
                }`}
              >
                <span className="block text-[10px] uppercase tracking-wider">Step {idx + 1}</span>
                <span className="hidden sm:block mt-0.5 truncate">{label}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Step Content */}
      <div className="mt-6 rounded-[24px] bg-surface dark:bg-dark-surface p-6 sm:p-8 border border-ink/8 dark:border-white/10 shadow-(--shadow-card)">
        {step === 0 && (
          <div>
            <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
              1. Customer Information
            </h2>
            <p className="mt-1 text-sm text-muted dark:text-dark-muted">
              No sign-up needed. Details stay in your browser.
            </p>

            <div className="mt-5 space-y-4 max-w-lg">
              <div>
                <label htmlFor="cust-name" className="block text-sm font-semibold text-ink dark:text-dark-text">
                  Full Name
                </label>
                <input
                  id="cust-name"
                  type="text"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  aria-invalid={Boolean(customerErrors.name)}
                  aria-describedby={customerErrors.name ? 'cust-name-err' : undefined}
                  placeholder="Rishanth P"
                  className="mt-1.5 h-11 w-full rounded-[12px] border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
                />
                {customerErrors.name && (
                  <p id="cust-name-err" role="alert" className="mt-1 text-xs text-flame-text dark:text-flame-dark">
                    {customerErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cust-phone" className="block text-sm font-semibold text-ink dark:text-dark-text">
                  Mobile Number
                </label>
                <input
                  id="cust-phone"
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  aria-invalid={Boolean(customerErrors.phone)}
                  aria-describedby={customerErrors.phone ? 'cust-phone-err' : undefined}
                  placeholder="9876543210"
                  className="mt-1.5 h-11 w-full rounded-[12px] border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
                />
                {customerErrors.phone && (
                  <p id="cust-phone-err" role="alert" className="mt-1 text-xs text-flame-text dark:text-flame-dark">
                    {customerErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cust-email" className="block text-sm font-semibold text-ink dark:text-dark-text">
                  Email Address
                </label>
                <input
                  id="cust-email"
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  aria-invalid={Boolean(customerErrors.email)}
                  aria-describedby={customerErrors.email ? 'cust-email-err' : undefined}
                  placeholder="you@example.com"
                  className="mt-1.5 h-11 w-full rounded-[12px] border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm text-ink dark:text-dark-text"
                />
                {customerErrors.email && (
                  <p id="cust-email-err" role="alert" className="mt-1 text-xs text-flame-text dark:text-flame-dark">
                    {customerErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (validateCustomer()) setStep(1);
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-bold text-ink hover:brightness-95 transition"
              >
                Continue to Address
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
                2. Delivery Address
              </h2>
              <button
                type="button"
                onClick={() => setShowNewAddrForm((v) => !v)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/15 dark:border-white/15 px-4 text-xs font-semibold text-ink dark:text-dark-text"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                {showNewAddrForm ? 'Cancel New Address' : 'Add New Address'}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {savedAddresses.map((addr) => {
                const selected = selectedAddressId === addr.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    aria-pressed={selected}
                    className={`flex flex-col items-start rounded-[16px] border p-4 text-left transition ${
                      selected
                        ? 'border-flame bg-flame/10'
                        : 'border-ink/12 dark:border-white/12 bg-cream/60 dark:bg-dark-elevated'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-flame-text dark:text-flame-dark">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {addr.label}
                    </span>
                    <span className="mt-1.5 text-sm font-medium text-ink dark:text-dark-text">
                      {addr.line1}
                    </span>
                    <span className="mt-0.5 text-xs text-muted dark:text-dark-muted">
                      {addr.city} — {addr.pincode}
                    </span>
                  </button>
                );
              })}
            </div>

            {addrErrors.general && (
              <p role="alert" className="mt-3 text-xs text-flame-text dark:text-flame-dark">
                {addrErrors.general}
              </p>
            )}

            {showNewAddrForm && (
              <form
                onSubmit={handleSaveNewAddress}
                className="mt-5 rounded-[16px] bg-cream dark:bg-dark-elevated p-4 border border-ink/10 dark:border-white/10 space-y-3"
              >
                <h3 className="font-display text-base font-bold text-ink dark:text-dark-text">
                  New Saved Address
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="addr-label" className="block text-xs font-semibold text-ink dark:text-dark-text">
                      Label
                    </label>
                    <input
                      id="addr-label"
                      type="text"
                      value={newAddr.label}
                      onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                      className="mt-1 h-10 w-full rounded-[10px] border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="addr-city" className="block text-xs font-semibold text-ink dark:text-dark-text">
                      City
                    </label>
                    <input
                      id="addr-city"
                      type="text"
                      value={newAddr.city}
                      onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                      className="mt-1 h-10 w-full rounded-[10px] border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-3 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="addr-line1" className="block text-xs font-semibold text-ink dark:text-dark-text">
                    Street &amp; Building
                  </label>
                  <input
                    id="addr-line1"
                    type="text"
                    value={newAddr.line1}
                    onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
                    aria-describedby={addrErrors.line1 ? 'addr-line1-err' : undefined}
                    className="mt-1 h-10 w-full rounded-[10px] border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-3 text-sm"
                  />
                  {addrErrors.line1 && (
                    <p id="addr-line1-err" role="alert" className="mt-1 text-xs text-flame-text dark:text-flame-dark">
                      {addrErrors.line1}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="addr-pin" className="block text-xs font-semibold text-ink dark:text-dark-text">
                    6-Digit Pincode
                  </label>
                  <input
                    id="addr-pin"
                    type="text"
                    value={newAddr.pincode}
                    onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                    aria-describedby={addrErrors.pincode ? 'addr-pin-err' : undefined}
                    className="mt-1 h-10 w-full max-w-xs rounded-[10px] border border-ink/15 dark:border-white/15 bg-surface dark:bg-dark-surface px-3 text-sm"
                  />
                  {addrErrors.pincode && (
                    <p id="addr-pin-err" role="alert" className="mt-1 text-xs text-flame-text dark:text-flame-dark">
                      {addrErrors.pincode}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-full bg-ink px-5 text-xs font-semibold text-cream dark:bg-dark-text dark:text-ink"
                >
                  Save Address
                </button>
              </form>
            )}

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="min-h-[44px] rounded-full border border-ink/15 dark:border-white/15 px-5 text-sm font-semibold text-ink dark:text-dark-text"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (validateAddressStep()) setStep(2);
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-bold text-ink"
              >
                Review Order Summary
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
              3. Order Summary
            </h2>
            <p className="mt-1 text-sm text-muted dark:text-dark-muted">
              You can still edit item customizations right here before payment.
            </p>

            <div className="mt-5 space-y-3">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-cream/70 dark:bg-dark-elevated p-3.5 border border-ink/8 dark:border-white/10"
                >
                  <div>
                    <p className="text-sm font-bold text-ink dark:text-dark-text">
                      {item.quantity}× {item.name}
                    </p>
                    <p className="text-xs text-muted dark:text-dark-muted">
                      {item.selectedSizeLabel}
                      {item.selectedAddOnLabels?.length > 0
                        ? ` · ${item.selectedAddOnLabels.join(', ')}`
                        : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setEditingCartItem(item)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-ink/15 dark:border-white/15 px-3 text-xs font-semibold text-ink dark:text-dark-text"
                    >
                      <Pencil className="h-3 w-3" aria-hidden="true" />
                      Edit
                    </button>
                    <span className="font-display text-sm font-bold text-ink dark:text-dark-text">
                      {formatINR(calculateItemTotal(item))}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <dl className="mt-5 space-y-2 border-t border-ink/10 dark:border-white/10 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted dark:text-dark-muted">Subtotal</dt>
                <dd>{formatINR(summary.subtotal)}</dd>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between text-sage-dark dark:text-sage">
                  <dt>Discount ({summary.appliedCoupon?.code})</dt>
                  <dd>−{formatINR(summary.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-muted dark:text-dark-muted">Delivery Fee</dt>
                <dd>{summary.deliveryFee === 0 ? 'FREE' : formatINR(summary.deliveryFee)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted dark:text-dark-muted">{APP_CONFIG.gstLabel}</dt>
                <dd>{formatINR(summary.tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-ink/10 dark:border-white/10 pt-2 text-base font-bold">
                <dt>Total</dt>
                <dd className="font-display text-xl">{formatINR(summary.total)}</dd>
              </div>
            </dl>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[44px] rounded-full border border-ink/15 dark:border-white/15 px-5 text-sm font-semibold text-ink dark:text-dark-text"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-bold text-ink"
              >
                Continue to Payment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-text">
              4. Payment Method (Demo UI)
            </h2>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-sage/15 px-3 py-1 text-xs font-semibold text-sage-dark dark:text-sage">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Simulated checkout — no real payment or card charge occurs.
            </div>

            <div className="mt-5 space-y-3">
              {[
                { id: 'upi', label: 'UPI (GPay / PhonePe / BHIM Demo)', icon: Smartphone },
                { id: 'card', label: 'Credit / Debit Card (Demo)', icon: CreditCard },
                { id: 'cod', label: 'Pay on Delivery (Demo Cash / QR)', icon: Wallet },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <label
                    key={opt.id}
                    className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[14px] border p-3.5 text-sm font-semibold transition ${
                      paymentMethod === opt.id
                        ? 'border-flame bg-flame/10 text-ink dark:text-dark-text'
                        : 'border-ink/12 dark:border-white/12 bg-cream/60 dark:bg-dark-elevated text-ink dark:text-dark-text'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      value={opt.id}
                      checked={paymentMethod === opt.id}
                      onChange={() => {
                        setPaymentMethod(opt.id);
                        setPaymentError('');
                      }}
                      className="h-4 w-4 accent-flame"
                    />
                    <Icon className="h-4 w-4 text-flame-text dark:text-flame-dark" aria-hidden="true" />
                    {opt.label}
                  </label>
                );
              })}
            </div>

            {paymentMethod === 'upi' && (
              <div className="mt-4 max-w-sm">
                <label htmlFor="upi-id" className="block text-xs font-semibold text-ink dark:text-dark-text">
                  Demo UPI ID
                </label>
                <input
                  id="upi-id"
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  aria-describedby={paymentError ? 'upi-err' : undefined}
                  className="mt-1 h-11 w-full rounded-[12px] border border-ink/15 dark:border-white/15 bg-cream dark:bg-dark-elevated px-3.5 text-sm"
                />
                {paymentError && (
                  <p id="upi-err" role="alert" className="mt-1 text-xs text-flame-text dark:text-flame-dark">
                    {paymentError}
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[44px] rounded-full border border-ink/15 dark:border-white/15 px-5 text-sm font-semibold text-ink dark:text-dark-text"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-bold text-ink hover:brightness-95 transition"
              >
                Place Demo Order · {formatINR(summary.total)}
              </button>
            </div>
          </div>
        )}

        {step === 4 && placedOrder && (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/20 text-sage-dark dark:text-sage">
              <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-sage-dark dark:text-sage">
              Demo Order Confirmed
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-ink dark:text-dark-text">
              Order {placedOrder.id}
            </h2>
            <p className="mt-2 max-w-md mx-auto text-sm text-muted dark:text-dark-muted">
              Thank you, {placedOrder.customer.name}. Your simulated order from{' '}
              <strong>{placedOrder.restaurantName}</strong> ({formatINR(placedOrder.summary.total)}) is now in our live 6-stage tracker.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate(`/tracking/${placedOrder.id}`)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-flame px-6 text-sm font-bold text-ink"
              >
                Track Live Simulation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/discover"
                className="inline-flex min-h-[46px] items-center rounded-full border border-ink/15 dark:border-white/15 px-6 text-sm font-semibold text-ink dark:text-dark-text"
              >
                Continue Exploring
              </Link>
            </div>
          </div>
        )}
      </div>

      <DishModal
        dish={editingDish}
        open={Boolean(editingCartItem && editingDish)}
        initialCartItem={editingCartItem}
        onClose={() => setEditingCartItem(null)}
      />
    </div>
  );
}
