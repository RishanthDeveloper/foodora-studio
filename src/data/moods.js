export const MOODS = [
  {
    id: 'comfort',
    label: 'Comfort',
    subtitle: 'Warm, rich & soul-soothing',
    description: 'Ven pongal, arisi paruppu sadam, bun parotta, and gentle home-style curries.',
    match: (dish) => dish.richness >= 2 && dish.spiceLevel <= 2 && (dish.moodTags.includes('comfort') || dish.richness === 3),
    explain: (dish) => {
      const reasons = [];
      if (dish.moodTags.includes('comfort')) reasons.push('Tagged as comfort food');
      if (dish.richness >= 2) reasons.push(`Richness ${dish.richness}/3`);
      if (dish.spiceLevel <= 2) reasons.push(`Gentle spice (${dish.spiceLevel}/3)`);
      return reasons;
    },
  },
  {
    id: 'spicy',
    label: 'Spicy',
    subtitle: 'Bold chilli & peppercorn heat',
    description: 'Fiery Chettinad, Madurai pepper, Kongu Pallipalayam, and chilli-oil plates.',
    match: (dish) => dish.spiceLevel >= 2 && (dish.moodTags.includes('spicy') || dish.spiceLevel === 3),
    explain: (dish) => {
      const reasons = [];
      if (dish.spiceLevel >= 2) reasons.push(`High spice level (${dish.spiceLevel}/3)`);
      if (dish.moodTags.includes('spicy')) reasons.push('Tagged as fiery / spicy');
      return reasons;
    },
  },
  {
    id: 'healthy',
    label: 'Healthy',
    subtitle: 'Light, vibrant & balanced',
    description: 'Millet bowls, grilled proteins, steamed plates, and fresh herb salads.',
    match: (dish) => dish.richness <= 1 && (dish.moodTags.includes('healthy') || dish.tags.includes('light')),
    explain: (dish) => {
      const reasons = [];
      if (dish.richness <= 1) reasons.push(`Light richness (${dish.richness}/3)`);
      if (dish.moodTags.includes('healthy')) reasons.push('Tagged as wholesome & balanced');
      if (dish.tags.includes('light')) reasons.push('Low-oil preparation');
      return reasons;
    },
  },
  {
    id: 'sweet',
    label: 'Sweet',
    subtitle: 'Mithai, bakes & caramel notes',
    description: 'Tirunelveli wheat halwa, paal payasam, Madurai jigarthanda, and warm tarts.',
    match: (dish) => dish.sweetness >= 2 || dish.moodTags.includes('sweet') || dish.categories.includes('Desserts'),
    explain: (dish) => {
      const reasons = [];
      if (dish.sweetness >= 2) reasons.push(`Sweetness ${dish.sweetness}/3`);
      if (dish.categories.includes('Desserts')) reasons.push('Dessert course');
      if (dish.moodTags.includes('sweet')) reasons.push('Tagged for sweet cravings');
      return reasons;
    },
  },
  {
    id: 'quick-bites',
    label: 'Quick Bites',
    subtitle: 'Crisp, snackable & fast',
    description: 'Street-style chaats, dim sum, wood-fired flatbreads, and crisp starters.',
    match: (dish) => dish.moodTags.includes('quick-bites') || dish.categories.includes('Starters') || dish.price <= 260,
    explain: (dish) => {
      const reasons = [];
      if (dish.moodTags.includes('quick-bites')) reasons.push('Tagged as quick bite');
      if (dish.categories.includes('Starters')) reasons.push('Starter / small plate');
      if (dish.price <= 260) reasons.push(`Snack-friendly price (₹${dish.price})`);
      return reasons;
    },
  },
  {
    id: 'celebration',
    label: 'Celebration',
    subtitle: 'Feast-worthy & royal spreads',
    description: 'Dum biryanis, chef tasting platters, and celebratory multi-spice classics.',
    match: (dish) => dish.moodTags.includes('celebration') || dish.popularityScore >= 90,
    explain: (dish) => {
      const reasons = [];
      if (dish.moodTags.includes('celebration')) reasons.push('Tagged for celebrations');
      if (dish.popularityScore >= 90) reasons.push(`Top signature (${dish.popularityScore}% popularity)`);
      return reasons;
    },
  },
  {
    id: 'traditional',
    label: 'Traditional',
    subtitle: 'Heirloom & regional roots',
    description: 'Time-honoured regional recipes from coastal, southern, and royal kitchens.',
    match: (dish) => dish.moodTags.includes('traditional') || dish.tags.includes('heirloom'),
    explain: (dish) => {
      const reasons = [];
      if (dish.moodTags.includes('traditional')) reasons.push('Tagged as traditional recipe');
      if (dish.tags.includes('heirloom')) reasons.push('Heirloom regional preparation');
      return reasons;
    },
  },
];
