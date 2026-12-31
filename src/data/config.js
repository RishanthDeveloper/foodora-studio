export const APP_CONFIG = {
  currencySymbol: '₹',
  gstRate: 0.05, // Configurable 5% demo GST-style tax
  gstLabel: 'Demo GST (5%)',
  defaultDeliveryFee: 40,
  freeDeliveryThreshold: 499,
  maxCompareRestaurants: 3,
};

export function getTimeAwareOffer(hour = new Date().getHours()) {
  if (hour >= 6 && hour < 11) {
    return {
      badge: 'Morning Tiffin & Filter Kaapi',
      title: '₹75 off Mylapore & Coimbatore breakfast kitchens',
      code: 'STUDIO75',
      window: '6:00 AM – 11:00 AM',
    };
  }
  if (hour >= 11 && hour < 16) {
    return {
      badge: 'Midday Banana Leaf Virundhu',
      title: '20% off Tamil meals & biryanis (up to ₹150)',
      code: 'CRAVE20',
      window: '11:00 AM – 4:00 PM',
    };
  }
  if (hour >= 16 && hour < 19) {
    return {
      badge: 'Evening Sundal, Vadai & Chai',
      title: 'Zero delivery fee on orders above ₹499',
      code: 'FEAST120',
      window: '4:00 PM – 7:00 PM',
    };
  }
  return {
    badge: 'Madurai & Chennai Late-Night',
    title: 'Flat ₹120 off kothu parotta & dinner spreads above ₹699',
    code: 'FEAST120',
    window: '7:00 PM – 2:00 AM',
  };
}
