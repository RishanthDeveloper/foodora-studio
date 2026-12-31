import { describe, expect, it } from 'vitest';
import {
  calculateCartSummary,
  calculateDiscount,
  calculateItemTotal,
  calculateItemUnitPrice,
  validateCoupon,
} from './pricing';
import { COUPONS } from '../data/coupons';

const sampleDish = {
  id: 'd1',
  price: 280,
  sizeOptions: [
    { id: 'regular', label: 'Regular', priceDelta: 0 },
    { id: 'large', label: 'Large', priceDelta: 90 },
  ],
  addOns: [
    { id: 'ghee', label: 'Extra Ghee', price: 35 },
    { id: 'raita', label: 'Mint Raita', price: 45 },
  ],
};

describe('pricing utilities', () => {
  it('calculates unit price with size delta and multiple add-ons', () => {
    expect(calculateItemUnitPrice(sampleDish, 'regular', [])).toBe(280);
    expect(calculateItemUnitPrice(sampleDish, 'large', ['ghee', 'raita'])).toBe(450);
  });

  it('calculates line item total by multiplying unit price and quantity', () => {
    expect(calculateItemTotal({ unitPrice: 315, quantity: 3 })).toBe(945);
  });

  it('validates minimum order, expiry, and first-order-only coupon rules', () => {
    const welcome = COUPONS.find((c) => c.code === 'WELCOME25');
    const expired = COUPONS.find((c) => c.code === 'MONSOON10');

    expect(validateCoupon(welcome, { subtotal: 300, isFirstOrder: true }).valid).toBe(false);
    expect(validateCoupon(welcome, { subtotal: 400, isFirstOrder: false }).valid).toBe(false);
    expect(validateCoupon(welcome, { subtotal: 400, isFirstOrder: true }).valid).toBe(true);
    expect(validateCoupon(expired, { subtotal: 500, isFirstOrder: true }).valid).toBe(false);
  });

  it('caps percentage discounts at maxDiscount and flat discounts at subtotal', () => {
    const crave20 = COUPONS.find((c) => c.code === 'CRAVE20'); // 20% up to 150
    const feast120 = COUPONS.find((c) => c.code === 'FEAST120'); // flat 120

    expect(calculateDiscount(crave20, 500)).toBe(100);
    expect(calculateDiscount(crave20, 1200)).toBe(150);
    expect(calculateDiscount(feast120, 80)).toBe(80);
  });

  it('computes cart summary with delivery threshold, coupon discount, and 5% GST rounding', () => {
    const items = [{ unitPrice: 400, quantity: 1 }];
    const summary = calculateCartSummary({
      items,
      couponCode: 'CRAVE20',
      restaurant: { deliveryFee: 45 },
      isFirstOrder: false,
    });

    // subtotal 400, discount 80 (20%), taxable 320, tax 5% of 320 = 16, deliveryFee 45 (since 400 < 499)
    expect(summary.subtotal).toBe(400);
    expect(summary.discount).toBe(80);
    expect(summary.tax).toBe(16);
    expect(summary.deliveryFee).toBe(45);
    expect(summary.total).toBe(381);
    expect(summary.appliedCoupon?.code).toBe('CRAVE20');
  });

  it('waives delivery fee when subtotal meets free delivery threshold', () => {
    const items = [{ unitPrice: 550, quantity: 1 }];
    const summary = calculateCartSummary({
      items,
      restaurant: { deliveryFee: 45 },
    });

    expect(summary.deliveryFee).toBe(0);
    // 550 * 0.05 = 27.5 -> rounded to 28
    expect(summary.tax).toBe(28);
    expect(summary.total).toBe(578);
  });

  it('returns zeroed summary for empty cart', () => {
    const summary = calculateCartSummary({ items: [], couponCode: 'CRAVE20' });
    expect(summary.total).toBe(0);
    expect(summary.itemCount).toBe(0);
    expect(summary.appliedCoupon).toBeNull();
  });
});
