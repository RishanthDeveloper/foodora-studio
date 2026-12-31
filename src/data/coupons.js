export const COUPONS = [
  {
    code: 'WELCOME25',
    title: '25% off your first studio order',
    description: '25% off up to ₹180 on your first demo order above ₹349.',
    type: 'percent',
    value: 25,
    maxDiscount: 180,
    minOrder: 349,
    firstOrderOnly: true,
    onePerOrder: true,
    expiresAt: '2028-12-31T23:59:59Z',
  },
  {
    code: 'CRAVE20',
    title: '20% off curated kitchens',
    description: '20% off up to ₹150 on orders of ₹399 or more.',
    type: 'percent',
    value: 20,
    maxDiscount: 150,
    minOrder: 399,
    firstOrderOnly: false,
    onePerOrder: true,
    expiresAt: '2028-12-31T23:59:59Z',
  },
  {
    code: 'STUDIO75',
    title: 'Flat ₹75 off',
    description: 'Instant ₹75 off on orders of ₹299 or more.',
    type: 'flat',
    value: 75,
    maxDiscount: 75,
    minOrder: 299,
    firstOrderOnly: false,
    onePerOrder: true,
    expiresAt: '2028-12-31T23:59:59Z',
  },
  {
    code: 'FEAST120',
    title: 'Flat ₹120 off spreads',
    description: 'Save ₹120 when your order reaches ₹699.',
    type: 'flat',
    value: 120,
    maxDiscount: 120,
    minOrder: 699,
    firstOrderOnly: false,
    onePerOrder: true,
    expiresAt: '2028-12-31T23:59:59Z',
  },
  {
    code: 'MONSOON10',
    title: 'Expired seasonal demo coupon',
    description: 'Kept to demonstrate expiry validation in cart.',
    type: 'percent',
    value: 10,
    maxDiscount: 100,
    minOrder: 200,
    firstOrderOnly: false,
    onePerOrder: true,
    expiresAt: '2024-09-30T23:59:59Z',
  },
];

export function findCouponByCode(code) {
  if (!code || typeof code !== 'string') return null;
  const normalized = code.trim().toUpperCase();
  return COUPONS.find((c) => c.code === normalized) || null;
}
