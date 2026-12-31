const STD_SIZES = [
  { id: 'regular', label: 'Regular', priceDelta: 0 },
  { id: 'large', label: 'Generous Portion', priceDelta: 70 },
];

const RICE_SIZES = [
  { id: 'regular', label: 'Single Handi', priceDelta: 0 },
  { id: 'large', label: 'Family Bucket (2–3)', priceDelta: 190 },
];

const PIZZA_SIZES = [
  { id: 'regular', label: '10-inch Personal', priceDelta: 0 },
  { id: 'large', label: '12-inch Artisan', priceDelta: 130 },
];

const ADDONS_TIFFIN = [
  { id: 'ghee', label: 'Pure Cow Ghee Drizzle', price: 30 },
  { id: 'podi', label: 'Idli Milagai Podi & Gingelly Oil', price: 25 },
  { id: 'chutney', label: 'Extra Kara & Coconut Chutney', price: 20 },
];

const ADDONS_NONVEG = [
  { id: 'salna', label: 'Extra Madurai Chicken Salna', price: 45 },
  { id: 'kalakki', label: 'Pepper Egg Kalakki', price: 55 },
  { id: 'onion-raita', label: 'Shallot Thayir Pachadi', price: 30 },
];

const ADDONS_GLOBAL = [
  { id: 'chili-oil', label: 'House Crispy Chilli Oil', price: 35 },
  { id: 'herb-dip', label: 'Roasted Garlic Herb Dip', price: 40 },
  { id: 'cheese', label: 'Aged Parmigiano Shavings', price: 60 },
];

const ADDONS_SWEET = [
  { id: 'cashews', label: 'Ghee-Roasted Cashews & Raisins', price: 40 },
  { id: 'rabri', label: 'Chilled Badam Milk Pour', price: 50 },
];

function d(
  id,
  restaurantId,
  name,
  description,
  price,
  isVeg,
  spiceLevel,
  sweetness,
  richness,
  tags,
  moodTags,
  categories,
  ingredients,
  popularityScore,
  image,
  sizeOptions = STD_SIZES,
  addOns = ADDONS_TIFFIN
) {
  return {
    id,
    restaurantId,
    name,
    description,
    price,
    isVeg,
    spiceLevel,
    sweetness,
    richness,
    tags,
    moodTags,
    categories,
    ingredients,
    sizeOptions,
    addOns,
    popularityScore,
    image,
  };
}

export const DISHES = [
  // 1. Kaveri Brass Kitchen (Chennai - Mylapore)
  d('d1', 'kaveri-brass-kitchen', 'Ghee Roast Masala Dosa', 'Crisp golden fermented crepe roasted in cow ghee with spiced potato masala and three chutneys.', 165, true, 1, 0, 2, ['heirloom', 'crispy', 'signature'], ['comfort', 'traditional', 'quick-bites'], ['Mains'], ['Raw Rice', 'Urad Dal', 'Ghee', 'Potato'], 97, '/images/photos/masala-dosa.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d2', 'kaveri-brass-kitchen', 'Mallige Idli & Drumstick Sambar', 'Three pillowy steamed idlis bathed in aromatic drumstick-shallot sambar and coconut chutney.', 110, true, 1, 0, 1, ['light', 'heirloom', 'breakfast'], ['healthy', 'comfort', 'traditional'], ['Starters'], ['Idli Rice', 'Urad Dal', 'Toor Dal', 'Drumstick'], 94, '/images/photos/idli-sambar.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d3', 'kaveri-brass-kitchen', 'Ghee Ven Pongal & Vadai', 'Slow-cooked raw rice and moong dal tempered with black pepper, cumin, curry leaves, and cashews.', 140, true, 1, 0, 2, ['heirloom', 'comfort'], ['comfort', 'traditional'], ['Mains'], ['Raw Rice', 'Moong Dal', 'Black Pepper', 'Ghee'], 92, '/images/photos/ven-pongal.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d4', 'kaveri-brass-kitchen', 'Ulundu Medu Vadai (2 pcs)', 'Crisp, airy black-gram fritters studded with crushed pepper and curry leaves.', 90, true, 1, 0, 2, ['crispy', 'snack'], ['quick-bites', 'traditional'], ['Starters'], ['Urad Dal', 'Black Pepper', 'Onion', 'Curry Leaves'], 89, '/images/photos/medu-vada.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d5', 'kaveri-brass-kitchen', 'Mylapore Brass Filter Coffee', 'Freshly brewed Kumbakonam-style chicory-arabica decoction poured frothy in brass davara.', 65, true, 0, 1, 1, ['coffee', 'signature'], ['comfort', 'quick-bites'], ['Beverages'], ['Arabica Coffee', 'Chicory', 'Milk'], 96, '/images/photos/filter-coffee.webp', STD_SIZES, []),
  d('d6', 'kaveri-brass-kitchen', 'Warm Paal Payasam', 'Slow-reduced milk and raw-rice pudding scented with green cardamom and roasted cashews.', 125, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'traditional'], ['Desserts'], ['Milk', 'Raw Rice', 'Cardamom', 'Cashews'], 88, '/images/photos/payasam.webp', STD_SIZES, ADDONS_SWEET),

  // 2. Vaigai Kari Virundhu (Madurai - Anna Nagar)
  d('d7', 'vaigai-kari-virundhu', 'Madurai Late-Night Kothu Parotta', 'Shredded flaky parotta minced on an iron tawa with egg, peppery salna, and curry leaves.', 195, false, 3, 0, 3, ['late-night', 'spicy', 'signature'], ['spicy', 'comfort', 'quick-bites'], ['Mains'], ['Parotta', 'Egg', 'Chicken Salna', 'Black Pepper'], 98, '/images/photos/kothu-parotta.webp', STD_SIZES, ADDONS_NONVEG),
  d('d8', 'vaigai-kari-virundhu', 'Madurai Kari Dosa', 'Thick uthappam-style dosa topped with spiced minced mutton keema, egg, and shallots.', 290, false, 3, 0, 3, ['heirloom', 'spicy', 'signature'], ['spicy', 'celebration'], ['Mains'], ['Dosa Batter', 'Mutton Keema', 'Egg', 'Shallots'], 96, '/images/photos/masala-dosa.webp', STD_SIZES, ADDONS_NONVEG),
  d('d9', 'vaigai-kari-virundhu', 'Bun Parotta & Mutton Salna', 'Two soft, layered Madurai-style bun parottas served with slow-simmered bone salna.', 170, false, 2, 0, 2, ['heirloom', 'comfort'], ['comfort', 'traditional'], ['Breads'], ['Maida', 'Milk', 'Mutton Salna'], 94, '/images/photos/parotta-salna.webp', STD_SIZES, ADDONS_NONVEG),
  d('d10', 'vaigai-kari-virundhu', 'Chettinad Chicken Chukka', 'Boneless chicken pan-roasted with roasted coriander, fennel, and Ramnad mundu red chillies.', 280, false, 3, 0, 2, ['spicy', 'chettinad'], ['spicy'], ['Starters'], ['Chicken', 'Fennel', 'Coriander', 'Curry Leaves'], 93, '/images/photos/chettinad-chicken.webp', STD_SIZES, ADDONS_NONVEG),
  d('d11', 'vaigai-kari-virundhu', 'Madurai Famous Jigarthanda', 'Chilled almond-gum, nannari, and thickened milk topped with house malai ice cream.', 135, true, 0, 3, 2, ['sweet', 'heirloom', 'signature'], ['sweet', 'quick-bites'], ['Beverages'], ['Badam Pisin', 'Nannari', 'Reduced Milk'], 97, '/images/photos/jigarthanda.webp', STD_SIZES, []),
  d('d12', 'vaigai-kari-virundhu', 'Kuzhi Paniyaram & Kara Chutney', 'Crisp fermented batter dumplings pan-cooked in a cast-iron paniyaram chatti.', 120, true, 1, 0, 1, ['snack', 'heirloom'], ['quick-bites', 'traditional'], ['Starters'], ['Rice', 'Urad Dal', 'Mustard', 'Onion'], 87, '/images/photos/paniyaram.webp', STD_SIZES, ADDONS_TIFFIN),

  // 3. Kongu Nattu Mess (Coimbatore - RS Puram)
  d('d13', 'kongu-nattu-mess', 'Pallipalayam Chicken Fry', 'Kongu classic: country-style chicken sautéed with shallots, deseeded red chillies, and coconut slivers.', 295, false, 3, 0, 2, ['kongu', 'heirloom', 'signature'], ['spicy', 'traditional'], ['Starters'], ['Chicken', 'Shallots', 'Red Chilli', 'Coconut'], 96, '/images/photos/chettinad-chicken.webp', STD_SIZES, ADDONS_NONVEG),
  d('d14', 'kongu-nattu-mess', 'Kongu Nattu Kozhi Kuzhambu & Rice', 'Country chicken curry stone-ground with roasted coriander and shallots, served with steamed rice.', 330, false, 2, 0, 2, ['kongu', 'comfort'], ['comfort', 'traditional'], ['Mains'], ['Country Chicken', 'Shallots', 'Coriander', 'Rice'], 93, '/images/photos/chettinad-chicken.webp', STD_SIZES, ADDONS_NONVEG),
  d('d15', 'kongu-nattu-mess', 'Arisi Paruppu Sadam', 'Coimbatore comfort bowl of ponni rice and toor dal tempered with garlic, turmeric, and ghee.', 190, true, 1, 0, 2, ['kongu', 'comfort', 'heirloom'], ['comfort', 'traditional'], ['Mains'], ['Ponni Rice', 'Toor Dal', 'Garlic', 'Ghee'], 91, '/images/photos/ven-pongal.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d16', 'kongu-nattu-mess', 'Veechu Parotta & Veg Kurma', 'Paper-thin hand-thrown flaky parotta paired with cashew-fennel vegetable kurma.', 155, true, 1, 0, 2, ['comfort'], ['comfort', 'quick-bites'], ['Breads'], ['Flour', 'Oil', 'Coconut', 'Fennel'], 88, '/images/photos/parotta-salna.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d17', 'kongu-nattu-mess', 'Karupatti Filter Coffee', 'Brass filter coffee sweetened naturally with Tirunelveli palm jaggery.', 75, true, 0, 2, 1, ['coffee', 'heirloom'], ['comfort', 'quick-bites'], ['Beverages'], ['Coffee', 'Palm Jaggery', 'Milk'], 90, '/images/photos/filter-coffee.webp', STD_SIZES, []),
  d('d18', 'kongu-nattu-mess', 'Elaneer Paal Payasam', 'Chilled tender-coconut and cardamom milk payasam topped with toasted cashews.', 145, true, 0, 2, 2, ['sweet'], ['sweet', 'comfort'], ['Desserts'], ['Tender Coconut', 'Milk', 'Cardamom'], 92, '/images/photos/payasam.webp', STD_SIZES, ADDONS_SWEET),

  // 4. Palar Dum House (Vellore - Katpadi)
  d('d19', 'palar-dum-house', 'Ambur Star Mutton Biryani', 'Authentic Ambur seeraga samba rice and tender mutton cooked with red-chilli paste, curd, and mint.', 360, false, 2, 0, 3, ['biryani', 'heirloom', 'signature'], ['celebration', 'traditional'], ['Mains'], ['Seeraga Samba', 'Mutton', 'Red Chilli', 'Mint'], 98, '/images/photos/mutton-biryani.webp', RICE_SIZES, ADDONS_NONVEG),
  d('d20', 'palar-dum-house', 'Ambur Chicken Dum Biryani', 'Fragrant short-grain seeraga samba chicken biryani served with brinjal thokku and pachadi.', 290, false, 2, 0, 2, ['biryani', 'signature'], ['celebration', 'comfort'], ['Mains'], ['Seeraga Samba', 'Chicken', 'Brinjal', 'Curd'], 95, '/images/photos/chicken-biryani.webp', RICE_SIZES, ADDONS_NONVEG),
  d('d21', 'palar-dum-house', 'Vellore Chicken 65', 'Crisp curry-leaf and ginger-garlic marinated chicken bites fried golden.', 240, false, 3, 0, 2, ['spicy', 'crispy'], ['spicy', 'quick-bites'], ['Starters'], ['Chicken', 'Curry Leaves', 'Ginger', 'Chilli'], 91, '/images/photos/chettinad-chicken.webp', STD_SIZES, ADDONS_NONVEG),
  d('d22', 'palar-dum-house', 'Veg Seeraga Samba Kuska & Kurma', 'Spiced biryani rice layered with mint and fried shallots, paired with rich vegetable kurma.', 210, true, 2, 0, 2, ['biryani', 'comfort'], ['comfort'], ['Mains'], ['Seeraga Samba', 'Mint', 'Vegetables'], 86, '/images/photos/chicken-biryani.webp', RICE_SIZES, ADDONS_TIFFIN),
  d('d23', 'palar-dum-house', 'Inji Elakkai Chai', 'Strong crushed-ginger and cardamom milk tea brewed in brass.', 60, true, 0, 2, 1, ['chai', 'snack'], ['quick-bites', 'comfort'], ['Beverages'], ['Tea', 'Ginger', 'Cardamom'], 88, '/images/photos/samosa-chai.webp', STD_SIZES, []),
  d('d24', 'palar-dum-house', 'Bread Halwa (Ambur Style)', 'Rich ghee-toasted bread simmered in saffron milk, khoya, and cashews.', 130, true, 0, 3, 3, ['sweet', 'heirloom'], ['sweet', 'celebration'], ['Desserts'], ['Bread', 'Ghee', 'Milk', 'Cashews'], 92, '/images/photos/halwa.webp', STD_SIZES, ADDONS_SWEET),

  // 5. Dindigul Seeraga Pot (Madurai - KK Nagar)
  d('d25', 'dindigul-seeraga-pot', 'Dindigul Mutton Biryani', 'Tangy curd-and-peppercorn seeraga samba mutton biryani slow-cooked over wood embers.', 370, false, 2, 0, 3, ['biryani', 'heirloom', 'signature'], ['celebration', 'traditional'], ['Mains'], ['Seeraga Samba', 'Mutton', 'Black Pepper', 'Curd'], 97, '/images/photos/mutton-biryani.webp', RICE_SIZES, ADDONS_NONVEG),
  d('d26', 'dindigul-seeraga-pot', 'Dindigul Chicken Biryani', 'Aromatic short-grain chicken biryani balanced with lemon, mint, and freshly ground pepper.', 295, false, 2, 0, 2, ['biryani'], ['celebration', 'comfort'], ['Mains'], ['Seeraga Samba', 'Chicken', 'Mint', 'Pepper'], 94, '/images/photos/chicken-biryani.webp', RICE_SIZES, ADDONS_NONVEG),
  d('d27', 'dindigul-seeraga-pot', 'Kothu Parotta & Pepper Gravy', 'Iron-griddle chopped parotta tossed with spicy chicken salna and curry leaves.', 190, false, 3, 0, 2, ['spicy', 'late-night'], ['spicy', 'quick-bites'], ['Mains'], ['Parotta', 'Chicken Salna', 'Pepper'], 92, '/images/photos/kothu-parotta.webp', STD_SIZES, ADDONS_NONVEG),
  d('d28', 'dindigul-seeraga-pot', 'Pepper Chicken Roast', 'Pan-tossed chicken coated in crushed Tellicherry-style black pepper and shallots.', 275, false, 3, 0, 2, ['spicy'], ['spicy'], ['Starters'], ['Chicken', 'Black Pepper', 'Shallots'], 90, '/images/photos/chettinad-chicken.webp', STD_SIZES, ADDONS_NONVEG),
  d('d29', 'dindigul-seeraga-pot', 'Madurai Rose Jigarthanda', 'Thickened milk cooler with badam pisin, nannari syrup, and creamy basundi.', 140, true, 0, 3, 2, ['sweet'], ['sweet', 'quick-bites'], ['Beverages'], ['Milk', 'Badam Pisin', 'Nannari'], 93, '/images/photos/jigarthanda.webp', STD_SIZES, []),
  d('d30', 'dindigul-seeraga-pot', 'Ghee Paal Payasam', 'Traditional cardamom milk payasam finished with golden cashews.', 120, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'traditional'], ['Desserts'], ['Milk', 'Rice', 'Cardamom'], 86, '/images/photos/payasam.webp', STD_SIZES, ADDONS_SWEET),

  // 6. Marina Kadal Kitchen (Chennai - Adyar)
  d('d31', 'marina-kadal-kitchen', 'Vanjaram Meen Fry (Seer Fish)', 'Thick seer-fish steaks marinated in turmeric, red chilli, and lime, shallow-fried crisp.', 390, false, 3, 0, 2, ['seafood', 'spicy', 'signature'], ['spicy', 'celebration'], ['Starters'], ['Seer Fish', 'Turmeric', 'Red Chilli', 'Lime'], 96, '/images/photos/fish-fry.webp', STD_SIZES, ADDONS_NONVEG),
  d('d32', 'marina-kadal-kitchen', 'Chennai Meen Kuzhambu & Rice', 'Tangy tamarind and fenugreek coastal fish curry served with hot ponni rice.', 340, false, 2, 0, 2, ['seafood', 'heirloom'], ['traditional', 'comfort'], ['Mains'], ['Fish', 'Tamarind', 'Fenugreek', 'Ponni Rice'], 94, '/images/photos/fish-curry.webp', STD_SIZES, ADDONS_NONVEG),
  d('d33', 'marina-kadal-kitchen', 'Ramanathapuram Prawn Thokku', 'Juicy prawns slow-cooked in caramelized shallot, tomato, and roasted fennel masala.', 410, false, 3, 0, 2, ['seafood', 'spicy'], ['spicy', 'celebration'], ['Mains'], ['Prawns', 'Shallots', 'Fennel', 'Curry Leaves'], 95, '/images/photos/prawn-masala.webp', STD_SIZES, ADDONS_NONVEG),
  d('d34', 'marina-kadal-kitchen', 'Appam & Vegetable Sodhi', 'Lacy fermented rice hoppers served with gentle coconut-milk and ginger stew.', 210, true, 0, 1, 1, ['light', 'heirloom'], ['healthy', 'comfort', 'traditional'], ['Mains'], ['Rice', 'Coconut Milk', 'Ginger'], 89, '/images/photos/appam-stew.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d35', 'marina-kadal-kitchen', 'Kumbakonam Filter Kaapi', 'Rich brass-filter coffee frothed with farm milk.', 65, true, 0, 1, 1, ['coffee'], ['comfort', 'quick-bites'], ['Beverages'], ['Coffee', 'Milk'], 90, '/images/photos/filter-coffee.webp', STD_SIZES, []),
  d('d36', 'marina-kadal-kitchen', 'Caramelized Coconut Payasam', 'Jaggery and coconut-milk payasam with cardamom.', 135, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'traditional'], ['Desserts'], ['Coconut Milk', 'Jaggery', 'Cardamom'], 88, '/images/photos/payasam.webp', STD_SIZES, ADDONS_SWEET),

  // 7. Porunai Halwa & Tiffin (Tirunelveli - Palayamkottai)
  d('d37', 'porunai-halwa-and-tiffin', 'Tirunelveli Wheat Halwa', 'Glossy slow-cooked samba wheat and pure ghee halwa studded with roasted cashews.', 160, true, 0, 3, 3, ['sweet', 'heirloom', 'signature'], ['sweet', 'traditional', 'celebration'], ['Desserts'], ['Samba Wheat', 'Ghee', 'Sugar', 'Cashews'], 98, '/images/photos/halwa.webp', STD_SIZES, ADDONS_SWEET),
  d('d38', 'porunai-halwa-and-tiffin', 'Tirunelveli Sodhi & Idiyappam', 'Creamy coconut-milk and moong-dal vegetable sodhi paired with steamed string hoppers.', 175, true, 0, 1, 1, ['light', 'heirloom'], ['healthy', 'comfort', 'traditional'], ['Mains'], ['Rice Flour', 'Coconut Milk', 'Moong Dal'], 92, '/images/photos/appam-stew.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d39', 'porunai-halwa-and-tiffin', 'Crisp Ghee Podi Roast Dosa', 'Golden paper-crisp dosa brushed with house milagai podi and pure ghee.', 150, true, 2, 0, 2, ['crispy', 'heirloom'], ['comfort', 'traditional'], ['Mains'], ['Rice', 'Urad Dal', 'Idli Podi', 'Ghee'], 94, '/images/photos/masala-dosa.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d40', 'porunai-halwa-and-tiffin', 'Hot Sambar Idli & Medu Vadai', 'Steamed idlis dunked in piping-hot sambar with a crisp ulundu vadai on the side.', 130, true, 1, 0, 1, ['breakfast', 'light'], ['comfort', 'quick-bites'], ['Starters'], ['Idli', 'Sambar', 'Vadai'], 91, '/images/photos/idli-sambar.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d41', 'porunai-halwa-and-tiffin', 'Degree Filter Coffee', 'Strong, velvety South Indian filter coffee in stainless davara.', 60, true, 0, 1, 1, ['coffee'], ['comfort'], ['Beverages'], ['Coffee', 'Milk'], 93, '/images/photos/filter-coffee.webp', STD_SIZES, []),
  d('d42', 'porunai-halwa-and-tiffin', 'Sweet Kuzhi Paniyaram', 'Jaggery-and-cardamom laced paniyarams crisped in ghee.', 115, true, 0, 2, 2, ['sweet', 'snack'], ['sweet', 'quick-bites'], ['Desserts'], ['Rice', 'Jaggery', 'Cardamom', 'Ghee'], 89, '/images/photos/paniyaram.webp', STD_SIZES, ADDONS_SWEET),

  // 8. Cauvery Ilai Virundhu (Tiruchirappalli - Srirangam)
  d('d43', 'cauvery-ilai-virundhu', 'Banana Leaf Tamil Saiva Virundhu', '14-item traditional feast: ponni rice, sambar, rasam, vatha kuzhambu, kootu, poriyal, appalam & payasam.', 260, true, 1, 1, 2, ['heirloom', 'banana-leaf', 'signature'], ['traditional', 'comfort', 'celebration'], ['Mains'], ['Ponni Rice', 'Toor Dal', 'Tamarind', 'Vegetables'], 97, '/images/photos/banana-leaf-meals.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d44', 'cauvery-ilai-virundhu', 'Srirangam Temple Ven Pongal', 'Ghee-rich pepper and cumin pongal served with brinjal gothsu.', 135, true, 1, 0, 2, ['heirloom', 'comfort'], ['comfort', 'traditional'], ['Mains'], ['Raw Rice', 'Moong Dal', 'Ghee', 'Pepper'], 93, '/images/photos/ven-pongal.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d45', 'cauvery-ilai-virundhu', 'Medu Vadai & Coconut Chutney', 'Crisp golden urad-dal vadas served fresh and hot.', 85, true, 1, 0, 2, ['crispy', 'snack'], ['quick-bites', 'traditional'], ['Starters'], ['Urad Dal', 'Pepper', 'Coconut'], 88, '/images/photos/medu-vada.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d46', 'cauvery-ilai-virundhu', 'Kara Kuzhi Paniyaram', 'Savory tempered rice-lentil dumplings with tomato kara chutney.', 115, true, 2, 0, 1, ['snack', 'heirloom'], ['quick-bites', 'traditional'], ['Starters'], ['Rice', 'Urad Dal', 'Shallots'], 87, '/images/photos/paniyaram.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d47', 'cauvery-ilai-virundhu', 'Madurai Badam Jigarthanda', 'Cooling nannari and badam-pisin dessert drink.', 135, true, 0, 3, 2, ['sweet'], ['sweet'], ['Beverages'], ['Milk', 'Badam Pisin', 'Nannari'], 90, '/images/photos/jigarthanda.webp', STD_SIZES, []),
  d('d48', 'cauvery-ilai-virundhu', 'Semiya & Cashew Paal Payasam', 'Silky vermicelli milk pudding infused with cardamom and saffron.', 120, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'celebration'], ['Desserts'], ['Vermicelli', 'Milk', 'Cardamom'], 91, '/images/photos/payasam.webp', STD_SIZES, ADDONS_SWEET),

  // 9. Karaikudi Stone Hearth (Karur - Kovai Road)
  d('d49', 'karaikudi-stone-hearth', 'Chettinad Chicken Kuzhambu', 'Authentic Karaikudi chicken curry ground with kalpasi, star anise, and roasted red chillies.', 310, false, 3, 0, 2, ['chettinad', 'spicy', 'signature'], ['spicy', 'traditional'], ['Mains'], ['Chicken', 'Kalpasi', 'Star Anise', 'Shallots'], 96, '/images/photos/chettinad-chicken.webp', STD_SIZES, ADDONS_NONVEG),
  d('d50', 'karaikudi-stone-hearth', 'Karaikudi Prawn Masala', 'Fresh prawns tossed in stone-ground Chettinad pepper and fennel masala.', 395, false, 3, 0, 2, ['seafood', 'spicy'], ['spicy', 'celebration'], ['Mains'], ['Prawns', 'Black Pepper', 'Fennel'], 94, '/images/photos/prawn-masala.webp', STD_SIZES, ADDONS_NONVEG),
  d('d51', 'karaikudi-stone-hearth', 'Chettinad Fish Curry & Rice', 'Tangy tamarind and freshly ground coriander fish curry with steamed rice.', 330, false, 2, 0, 2, ['seafood', 'heirloom'], ['traditional', 'comfort'], ['Mains'], ['Fish', 'Tamarind', 'Coriander'], 90, '/images/photos/fish-curry.webp', STD_SIZES, ADDONS_NONVEG),
  d('d52', 'karaikudi-stone-hearth', 'Chettinad Kavuni Arisi & Paniyaram', 'Crisp savory paniyarams paired with Karaikudi tomato chutney.', 130, true, 2, 0, 1, ['heirloom'], ['quick-bites', 'traditional'], ['Starters'], ['Rice', 'Urad Dal', 'Tomato'], 86, '/images/photos/paniyaram.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d53', 'karaikudi-stone-hearth', 'Spiced Masala Chai', 'Strong cardamom-ginger milk tea brewed to order.', 60, true, 0, 1, 1, ['chai'], ['comfort', 'quick-bites'], ['Beverages'], ['Tea', 'Cardamom', 'Ginger'], 85, '/images/photos/samosa-chai.webp', STD_SIZES, []),
  d('d54', 'karaikudi-stone-hearth', 'Ghee Kavuni Wheat Halwa', 'Rich festive halwa made with roasted cashews and cardamom.', 155, true, 0, 3, 3, ['sweet', 'heirloom'], ['sweet', 'celebration'], ['Desserts'], ['Wheat', 'Ghee', 'Cardamom'], 91, '/images/photos/halwa.webp', STD_SIZES, ADDONS_SWEET),

  // 10. Yercaud Pepper Table (Salem - Fairlands)
  d('d55', 'yercaud-pepper-table', 'Salem Flaky Parotta & Salna', 'Two crisp, multi-layered tawa parottas with aromatic Salem-style pepper salna.', 160, false, 2, 0, 2, ['parotta', 'comfort'], ['comfort', 'traditional'], ['Breads'], ['Flour', 'Chicken Salna', 'Pepper'], 93, '/images/photos/parotta-salna.webp', STD_SIZES, ADDONS_NONVEG),
  d('d56', 'yercaud-pepper-table', 'Yercaud Pepper Chicken Kothu', 'Finely minced parotta tossed with pepper-roasted chicken, egg, and shallots.', 205, false, 3, 0, 3, ['spicy', 'late-night'], ['spicy', 'comfort'], ['Mains'], ['Parotta', 'Chicken', 'Egg', 'Pepper'], 94, '/images/photos/kothu-parotta.webp', STD_SIZES, ADDONS_NONVEG),
  d('d57', 'yercaud-pepper-table', 'Salem Thattu Vadai & Sundal', 'Crunchy spiced chickpea sundal served with tangy raw-mango toppings.', 110, true, 2, 0, 1, ['snack', 'spicy'], ['quick-bites'], ['Starters'], ['Chickpeas', 'Raw Mango', 'Carrot'], 88, '/images/photos/sundal-chaat.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d58', 'yercaud-pepper-table', 'Crisp Masala Roast Dosa', 'Golden tawa dosa stuffed with turmeric-tempered potato masala.', 145, true, 1, 0, 2, ['breakfast', 'crispy'], ['comfort', 'quick-bites'], ['Mains'], ['Rice', 'Potato', 'Mustard'], 90, '/images/photos/masala-dosa.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d59', 'yercaud-pepper-table', 'Shevaroy Estate Filter Coffee', 'Single-estate Yercaud Arabica coffee brewed in brass.', 70, true, 0, 1, 1, ['coffee', 'signature'], ['comfort'], ['Beverages'], ['Yercaud Coffee', 'Milk'], 95, '/images/photos/filter-coffee.webp', STD_SIZES, []),
  d('d60', 'yercaud-pepper-table', 'Warm Ghee Halwa', 'Melt-in-mouth wheat halwa studded with cashews.', 140, true, 0, 3, 3, ['sweet'], ['sweet'], ['Desserts'], ['Wheat', 'Ghee', 'Cashews'], 87, '/images/photos/halwa.webp', STD_SIZES, ADDONS_SWEET),

  // 11. Marutham Millet Kitchen (Coimbatore - Gandhipuram)
  d('d61', 'marutham-millet-kitchen', 'Thinai & Ragi Harvest Bowl', 'Foxtail millet with roasted sweet potato, greens, toasted sesame, and lemon-tahini.', 260, true, 0, 0, 1, ['light', 'healthy', 'signature'], ['healthy', 'comfort'], ['Mains'], ['Foxtail Millet', 'Sweet Potato', 'Sesame'], 93, '/images/photos/healthy-bowl.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d62', 'marutham-millet-kitchen', 'Kambu Idli & Drumstick Sambar', 'Steamed pearl-millet idlis served with low-oil drumstick sambar and mint chutney.', 135, true, 1, 0, 1, ['light', 'healthy'], ['healthy', 'traditional'], ['Starters'], ['Pearl Millet', 'Urad Dal', 'Drumstick'], 90, '/images/photos/idli-sambar.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d63', 'marutham-millet-kitchen', 'Samai Millet Ven Pongal', 'Little-millet pongal tempered with black pepper, cumin, and curry leaves.', 155, true, 1, 0, 1, ['light', 'healthy'], ['healthy', 'comfort'], ['Mains'], ['Little Millet', 'Moong Dal', 'Pepper'], 89, '/images/photos/ven-pongal.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d64', 'marutham-millet-kitchen', 'Ragi Appam & Coconut Stew', 'Steamed finger-millet hoppers with light vegetable coconut stew.', 185, true, 0, 1, 1, ['light', 'healthy'], ['healthy', 'comfort'], ['Mains'], ['Ragi', 'Coconut Milk', 'Vegetables'], 87, '/images/photos/appam-stew.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d65', 'marutham-millet-kitchen', 'Kovai Masala Chai', 'Cardamom and ginger tea with jaggery.', 60, true, 0, 1, 1, ['chai'], ['quick-bites'], ['Beverages'], ['Tea', 'Jaggery', 'Ginger'], 84, '/images/photos/samosa-chai.webp', STD_SIZES, []),
  d('d66', 'marutham-millet-kitchen', 'Millet & Jaggery Paal Payasam', 'Wholesome millet pudding sweetened with palm jaggery and cardamom.', 140, true, 0, 2, 1, ['healthy', 'sweet'], ['healthy', 'sweet'], ['Desserts'], ['Millet', 'Palm Jaggery', 'Milk'], 88, '/images/photos/payasam.webp', STD_SIZES, ADDONS_SWEET),

  // 12. Mylapore Sundal & Chai (Chennai - T. Nagar)
  d('d67', 'mylapore-sundal-and-chai', 'Marina Beach Masala Sundal', 'Steamed white chickpeas tossed with grated raw mango, coconut, mustard, and curry leaves.', 95, true, 2, 0, 1, ['street-food', 'light', 'signature'], ['quick-bites', 'healthy'], ['Starters'], ['Chickpeas', 'Raw Mango', 'Coconut', 'Curry Leaves'], 96, '/images/photos/sundal-chaat.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d68', 'mylapore-sundal-and-chai', 'Crisp Medu Vadai & Sambar', 'Golden urad-dal vadas served with hot tiffin sambar.', 95, true, 1, 0, 2, ['crispy', 'street-food'], ['quick-bites', 'traditional'], ['Starters'], ['Urad Dal', 'Pepper', 'Sambar'], 93, '/images/photos/medu-vada.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d69', 'mylapore-sundal-and-chai', 'T. Nagar Ghee Roast Dosa', 'Crisp street-style ghee roast with tomato-garlic kara chutney.', 150, true, 2, 0, 2, ['crispy', 'street-food'], ['quick-bites', 'comfort'], ['Mains'], ['Rice', 'Urad Dal', 'Ghee', 'Garlic'], 94, '/images/photos/masala-dosa.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d70', 'mylapore-sundal-and-chai', 'Kuzhi Paniyaram Platter', 'Six golden paniyarams with coconut and red-chilli chutneys.', 110, true, 1, 0, 1, ['snack', 'street-food'], ['quick-bites', 'traditional'], ['Starters'], ['Rice', 'Mustard', 'Onion'], 89, '/images/photos/paniyaram.webp', STD_SIZES, ADDONS_TIFFIN),
  d('d71', 'mylapore-sundal-and-chai', 'Samosa & Inji Masala Chai', 'Two crisp onion samosas paired with piping-hot ginger masala chai.', 90, true, 1, 1, 2, ['chai', 'snack', 'signature'], ['quick-bites', 'comfort'], ['Beverages'], ['Tea', 'Ginger', 'Potato', 'Onion'], 95, '/images/photos/samosa-chai.webp', STD_SIZES, []),
  d('d72', 'mylapore-sundal-and-chai', 'Brass Davara Filter Coffee', 'Classic Chennai morning filter kaapi.', 60, true, 0, 1, 1, ['coffee'], ['comfort', 'quick-bites'], ['Beverages'], ['Coffee', 'Milk'], 92, '/images/photos/filter-coffee.webp', STD_SIZES, []),

  // 13. Breeze Forno (Chennai - Velachery)
  d('d73', 'breeze-forno-chennai', 'San Marzano Margherita Pizza', '72-hour sourdough crust blistered in oak fire with mozzarella and sweet basil.', 460, true, 0, 0, 2, ['wood-fired', 'signature'], ['comfort', 'celebration'], ['Mains'], ['Sourdough', 'San Marzano', 'Mozzarella', 'Basil'], 96, '/images/photos/neapolitan-pizza.webp', PIZZA_SIZES, ADDONS_GLOBAL),
  d('d74', 'breeze-forno-chennai', 'Calabrian Chilli & Chicken Pizza', 'Wood-fired sourdough pie with roasted chicken, pickled chillies, and oregano.', 520, false, 2, 0, 3, ['wood-fired', 'spicy'], ['spicy', 'celebration'], ['Mains'], ['Sourdough', 'Chicken', 'Chilli', 'Mozzarella'], 93, '/images/photos/neapolitan-pizza.webp', PIZZA_SIZES, ADDONS_GLOBAL),
  d('d75', 'breeze-forno-chennai', 'Porcini & Garlic Tagliatelle', 'Fresh ribbon pasta tossed with wild mushrooms, roasted garlic butter, and parmigiano.', 440, true, 0, 0, 3, ['comfort', 'rich'], ['comfort'], ['Mains'], ['Pasta', 'Porcini', 'Butter', 'Parmigiano'], 91, '/images/photos/pasta-tagliatelle.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d76', 'breeze-forno-chennai', 'Creamy Makhani & Herb Pasta', 'Indo-Italian fusion penne in slow-simmered tomato-butter sauce.', 390, true, 1, 1, 3, ['comfort'], ['comfort'], ['Mains'], ['Pasta', 'Tomato', 'Cream'], 88, '/images/photos/butter-chicken.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d77', 'breeze-forno-chennai', 'Burnt Basque Cheesecake', 'Caramelized crust with molten vanilla-bean cheesecake centre.', 290, true, 0, 2, 3, ['sweet'], ['sweet', 'celebration'], ['Desserts'], ['Cream Cheese', 'Vanilla'], 94, '/images/photos/cheesecake.webp', STD_SIZES, ADDONS_SWEET),
  d('d78', 'breeze-forno-chennai', 'Espresso Mascarpone Tiramisu', 'Espresso-soaked savoiardi layered with whipped mascarpone and cocoa.', 275, true, 0, 3, 3, ['sweet', 'signature'], ['sweet', 'celebration'], ['Desserts'], ['Mascarpone', 'Espresso', 'Cocoa'], 95, '/images/photos/tiramisu.webp', STD_SIZES, ADDONS_SWEET),

  // 14. Bamboo Lantern (Tiruppur - Avinashi Road)
  d('d79', 'bamboo-lantern-tiruppur', 'Steamed Crystal Vegetable Dim Sum', 'Hand-folded translucent dumplings with water chestnut, shiitake, and sesame oil.', 290, true, 0, 0, 1, ['light', 'signature'], ['healthy', 'quick-bites'], ['Starters'], ['Water Chestnut', 'Shiitake', 'Sesame'], 92, '/images/photos/dim-sum.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d80', 'bamboo-lantern-tiruppur', 'Charred Ginger Miso Ramen', 'Slow-simmered kombu-miso broth with ramen noodles, charred greens, and soft egg.', 390, false, 1, 0, 2, ['comfort', 'broth'], ['comfort'], ['Mains'], ['Miso', 'Noodles', 'Greens', 'Egg'], 93, '/images/photos/ramen-bowl.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d81', 'bamboo-lantern-tiruppur', 'Spicy Sichuan Chilli Ramen', 'Fiery peppercorn and chilli-oil ramen broth topped with crisp tofu and scallions.', 370, true, 3, 0, 2, ['spicy', 'broth'], ['spicy', 'comfort'], ['Mains'], ['Ramen', 'Chilli Oil', 'Tofu'], 91, '/images/photos/ramen-bowl.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d82', 'bamboo-lantern-tiruppur', 'Prawn & Scallion Dumplings', 'Steamed dumplings filled with minced prawns, ginger, and white pepper.', 330, false, 1, 0, 1, ['seafood', 'light'], ['quick-bites'], ['Starters'], ['Prawns', 'Ginger', 'Scallion'], 89, '/images/photos/dim-sum.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d83', 'bamboo-lantern-tiruppur', 'Jasmine & Ginger Iced Tea', 'Brewed jasmine tea with crushed ginger and lime.', 130, true, 0, 1, 0, ['light', 'refreshing'], ['healthy', 'quick-bites'], ['Beverages'], ['Jasmine Tea', 'Ginger', 'Lime'], 84, '/images/photos/samosa-chai.webp', STD_SIZES, []),
  d('d84', 'bamboo-lantern-tiruppur', 'Dark Cacao Sea Salt Tart', '70% single-origin South Indian cacao ganache in crisp cocoa shortcrust.', 245, true, 0, 2, 3, ['sweet'], ['sweet', 'celebration'], ['Desserts'], ['Cacao', 'Cream', 'Sea Salt'], 92, '/images/photos/chocolate-tart.webp', STD_SIZES, ADDONS_SWEET),

  // 15. Chola Sweets & Crumb (Thanjavur - Medical College Road)
  d('d85', 'chola-sweets-and-crumb', 'Burnt Basque Cheesecake Slice', 'Caramelized vanilla-bean cheesecake baked to a molten centre.', 280, true, 0, 2, 3, ['sweet', 'signature'], ['sweet', 'celebration'], ['Desserts'], ['Cream Cheese', 'Vanilla', 'Cream'], 96, '/images/photos/cheesecake.webp', STD_SIZES, ADDONS_SWEET),
  d('d86', 'chola-sweets-and-crumb', 'Dark Chocolate Sea Salt Tart', 'Velvety dark cacao ganache tart finished with flaky sea salt.', 250, true, 0, 2, 3, ['sweet', 'signature'], ['sweet'], ['Desserts'], ['Dark Chocolate', 'Cream', 'Salt'], 94, '/images/photos/chocolate-tart.webp', STD_SIZES, ADDONS_SWEET),
  d('d87', 'chola-sweets-and-crumb', 'Classic Espresso Tiramisu', 'Coffee-soaked sponge layered with whipped mascarpone.', 270, true, 0, 3, 3, ['sweet'], ['sweet', 'comfort'], ['Desserts'], ['Mascarpone', 'Espresso'], 93, '/images/photos/tiramisu.webp', STD_SIZES, ADDONS_SWEET),
  d('d88', 'chola-sweets-and-crumb', 'Thanjavur Ghee Halwa Cup', 'Warm wheat halwa topped with ghee-roasted cashews.', 150, true, 0, 3, 3, ['sweet', 'heirloom'], ['sweet', 'traditional'], ['Desserts'], ['Wheat', 'Ghee', 'Cashews'], 91, '/images/photos/halwa.webp', STD_SIZES, ADDONS_SWEET),
  d('d89', 'chola-sweets-and-crumb', 'Madurai Rose Jigarthanda', 'Chilled badam-pisin and thickened milk cooler.', 140, true, 0, 3, 2, ['sweet'], ['sweet', 'quick-bites'], ['Beverages'], ['Milk', 'Badam Pisin', 'Nannari'], 92, '/images/photos/jigarthanda.webp', STD_SIZES, []),
  d('d90', 'chola-sweets-and-crumb', 'Kumbakonam Filter Coffee', 'Freshly brewed South Indian filter coffee.', 65, true, 0, 1, 1, ['coffee'], ['comfort'], ['Beverages'], ['Coffee', 'Milk'], 90, '/images/photos/filter-coffee.webp', STD_SIZES, []),

  // 16. Noyyal Herb & Grill (Erode - Perundurai Road)
  d('d91', 'noyyal-herb-and-grill', 'Crisp Herb Falafel & Hummus Plate', 'Parsley-chickpea falafel served with whipped tahini hummus and warm pita.', 260, true, 1, 0, 1, ['light', 'mezze', 'signature'], ['healthy', 'quick-bites'], ['Starters'], ['Chickpeas', 'Parsley', 'Tahini', 'Pita'], 92, '/images/photos/falafel-mezze.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d92', 'noyyal-herb-and-grill', 'Quinoa & Roasted Veggie Bowl', 'Herbed quinoa with charred seasonal vegetables, greens, and lemon-olive dressing.', 295, true, 0, 0, 1, ['light', 'healthy'], ['healthy'], ['Mains'], ['Quinoa', 'Greens', 'Olive Oil'], 90, '/images/photos/healthy-bowl.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d93', 'noyyal-herb-and-grill', 'Smoked Tandoori Chicken & Dal Bowl', 'Char-grilled spiced chicken served alongside slow-simmered black lentils.', 360, false, 2, 0, 2, ['protein', 'comfort'], ['comfort', 'celebration'], ['Mains'], ['Chicken', 'Black Urad', 'Spices'], 91, '/images/photos/butter-chicken.webp', STD_SIZES, ADDONS_NONVEG),
  d('d94', 'noyyal-herb-and-grill', '24-Hour Simmered Dal Makhani', 'Creamy black urad lentils finished with white butter and roasted cumin.', 280, true, 1, 0, 3, ['comfort', 'rich'], ['comfort'], ['Mains'], ['Black Urad', 'Tomato', 'Butter'], 89, '/images/photos/dal-makhani.webp', STD_SIZES, ADDONS_GLOBAL),
  d('d95', 'noyyal-herb-and-grill', 'Spiced Ginger Chai', 'Freshly brewed ginger and cardamom tea.', 65, true, 0, 1, 1, ['chai'], ['quick-bites'], ['Beverages'], ['Tea', 'Ginger', 'Cardamom'], 85, '/images/photos/samosa-chai.webp', STD_SIZES, []),
  d('d96', 'noyyal-herb-and-grill', 'Dark Cacao Tart', 'Rich single-origin dark chocolate tart.', 240, true, 0, 2, 3, ['sweet'], ['sweet'], ['Desserts'], ['Cacao', 'Cream'], 88, '/images/photos/chocolate-tart.webp', STD_SIZES, ADDONS_SWEET),
];

export function getDishesByRestaurant(restaurantId) {
  return DISHES.filter((dish) => dish.restaurantId === restaurantId);
}

export function getDishById(id) {
  return DISHES.find((dish) => dish.id === id) || null;
}
