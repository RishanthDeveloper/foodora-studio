import { APP_CONFIG } from '../data/config';
import { findCouponByCode } from '../data/coupons';

export function roundCurrency(amount) {
  return Math.round((Number(amount) || 0) * 100) / 100;
}

export function formatINR(amount) {
  const rounded = Math.round(Number(amount) || 0);
  return `${APP_CONFIG.currencySymbol}${rounded.toLocaleString('en-IN')}`;
}

export function calculateItemUnitPrice(dish, selectedSizeId, selectedAddOnIds = []) {
  if (!dish) return 0;
  const base = Number(dish.price) || 0;
  const sizeOption = dish.sizeOptions?.find((s) => s.id === selectedSizeId);
  const sizeDelta = sizeOption ? Number(sizeOption.priceDelta) || 0 : 0;
  const addOnsTotal = (selectedAddOnIds || []).reduce((sum, addOnId) => {
    const found = dish.addOns?.find((a) => a.id === addOnId);
    return sum + (found ? Number(found.price) || 0 : 0);
  }, 0);

  return roundCurrency(base + sizeDelta + addOnsTotal);
}

export function calculateItemTotal(cartItem) {
  if (!cartItem) return 0;
  const unitPrice = Number(cartItem.unitPrice) || 0;
  const quantity = Math.max(1, Math.floor(Number(cartItem.quantity) || 1));
  return roundCurrency(unitPrice * quantity);
}

export function validateCoupon(coupon, { subtotal, isFirstOrder = true, now = new Date() } = {}) {
  if (!coupon) {
    return { valid: false, reason: 'Coupon code not found.' };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < now.getTime()) {
    return { valid: false, reason: `Coupon ${coupon.code} has expired.` };
  }
  if (coupon.firstOrderOnly && !isFirstOrder) {
    return { valid: false, reason: `${coupon.code} is valid only on your first order.` };
  }
  if (subtotal < coupon.minOrder) {
    return {
      valid: false,
      reason: `Add ${formatINR(coupon.minOrder - subtotal)} more to unlock ${coupon.code} (min ${formatINR(coupon.minOrder)}).`,
    };
  }
  return { valid: true, reason: null };
}

export function calculateDiscount(coupon, subtotal) {
  if (!coupon || subtotal <= 0) return 0;
  if (coupon.type === 'percent') {
    const raw = (subtotal * coupon.value) / 100;
    const capped = coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
    return Math.min(Math.round(capped), subtotal);
  }
  if (coupon.type === 'flat') {
    return Math.min(Math.round(coupon.value), subtotal);
  }
  return 0;
}

export function calculateCartSummary({
  items = [],
  couponCode = null,
  restaurant = null,
  isFirstOrder = true,
  now = new Date(),
} = {}) {
  const itemCount = items.reduce((sum, item) => sum + Math.max(1, Math.floor(item.quantity || 1)), 0);
  const subtotal = roundCurrency(items.reduce((sum, item) => sum + calculateItemTotal(item), 0));

  if (items.length === 0 || subtotal === 0) {
    return {
      itemCount: 0,
      subtotal: 0,
      discount: 0,
      deliveryFee: 0,
      tax: 0,
      total: 0,
      appliedCoupon: null,
      couponError: null,
    };
  }

  let appliedCoupon = null;
  let couponError = null;
  let discount = 0;

  if (couponCode) {
    const coupon = typeof couponCode === 'string' ? findCouponByCode(couponCode) : couponCode;
    const validation = validateCoupon(coupon, { subtotal, isFirstOrder, now });
    if (validation.valid) {
      appliedCoupon = coupon;
      discount = calculateDiscount(coupon, subtotal);
    } else {
      couponError = validation.reason;
    }
  }

  const baseDeliveryFee = restaurant?.deliveryFee ?? APP_CONFIG.defaultDeliveryFee;
  const deliveryFee = subtotal >= APP_CONFIG.freeDeliveryThreshold ? 0 : baseDeliveryFee;

  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = Math.round(taxableAmount * APP_CONFIG.gstRate);
  const total = Math.max(0, Math.round(taxableAmount + deliveryFee + tax));

  return {
    itemCount,
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
    appliedCoupon,
    couponError,
  };
}
