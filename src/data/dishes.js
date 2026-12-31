const STD_SIZES = [
  { id: 'regular', label: 'Regular', priceDelta: 0 },
  { id: 'large', label: 'Generous Portion', priceDelta: 90 },
];

const RICE_SIZES = [
  { id: 'regular', label: 'Single Handi', priceDelta: 0 },
  { id: 'large', label: 'Sharing Handi', priceDelta: 180 },
];

const PIZZA_SIZES = [
  { id: 'regular', label: '10-inch Personal', priceDelta: 0 },
  { id: 'large', label: '12-inch Artisan', priceDelta: 140 },
];

const STD_ADDONS_SOUTH = [
  { id: 'ghee', label: 'Cultured A2 Ghee Drizzle', price: 35 },
  { id: 'podis', label: 'Roasted Gunpowder Podi', price: 25 },
  { id: 'chutney', label: 'Extra Coconut & Ginger Chutney', price: 20 },
];

const STD_ADDONS_NORTH = [
  { id: 'butter', label: 'White Makhan Top-Up', price: 35 },
  { id: 'raita', label: 'Roasted Jeera Boondi Raita', price: 45 },
  { id: 'laccha', label: 'Crisp Pickled Onions', price: 20 },
];

const STD_ADDONS_GLOBAL = [
  { id: 'chili-oil', label: 'House Crispy Chilli Oil', price: 35 },
  { id: 'herb-dip', label: 'Roasted Garlic Herb Dip', price: 40 },
  { id: 'cheese', label: 'Aged Parmigiano Shavings', price: 65 },
];

const STD_ADDONS_SWEET = [
  { id: 'nuts', label: 'Toasted Pistachio & Almond Crumble', price: 45 },
  { id: 'rabri', label: 'Warm Saffron Rabri Pour', price: 55 },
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
  addOns = STD_ADDONS_SOUTH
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
  // 1. Kaveri Brass Kitchen (kaveri-brass-kitchen)
  d('d1', 'kaveri-brass-kitchen', 'Mysore Ghee Roast Masala Dosa', 'Fermented red-rice crepe roasted in A2 ghee with red-garlic chutney and spiced potato palya.', 210, true, 2, 0, 2, ['heirloom', 'crispy', 'signature'], ['comfort', 'traditional', 'quick-bites'], ['Mains'], ['Rice', 'Urad Dal', 'Ghee', 'Potato', 'Garlic'], 96, '/images/dishes/d-south.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d2', 'kaveri-brass-kitchen', 'Mallige Idli & Sambar', 'Steamed jasmine-soft idlis served with drumstick-shallot sambar and three stone-ground chutneys.', 150, true, 1, 0, 1, ['light', 'heirloom', 'breakfast'], ['healthy', 'comfort', 'traditional'], ['Starters'], ['Idli Rice', 'Urad Dal', 'Toor Dal', 'Drumstick'], 91, '/images/dishes/d-south.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d3', 'kaveri-brass-kitchen', 'Bisi Bele Bath Bowl', 'Temple-style spiced lentil and rice medley finished with cashews, curry leaves, and boondi.', 230, true, 2, 0, 2, ['heirloom', 'comfort'], ['comfort', 'traditional'], ['Mains'], ['Sona Masoori', 'Toor Dal', 'Tamarind', 'Cashews'], 88, '/images/dishes/d-south.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d4', 'kaveri-brass-kitchen', 'Maddur Vada & Chutney', 'Crisp onion-semolina fritters scented with curry leaves and crushed black pepper.', 135, true, 1, 0, 2, ['crispy', 'snack'], ['quick-bites', 'traditional'], ['Starters'], ['Semolina', 'Rice Flour', 'Onion', 'Curry Leaves'], 85, '/images/dishes/d-chaat.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d5', 'kaveri-brass-kitchen', 'Chikmagalur Brass Filter Coffee', 'Slow-dripped 80:20 peaberry decoction frothed with farm milk in a brass davara.', 95, true, 0, 1, 1, ['coffee', 'signature'], ['comfort', 'quick-bites'], ['Beverages'], ['Arabica Coffee', 'Chicory', 'Milk'], 94, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d6', 'kaveri-brass-kitchen', 'Pineapple Kesari Bath', 'Warm saffron-tinted semolina pudding studded with roasted cashews and caramelized pineapple.', 140, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'traditional'], ['Desserts'], ['Rava', 'Saffron', 'Pineapple', 'Ghee'], 86, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 2. Tandoor & Copper (tandoor-and-copper)
  d('d7', 'tandoor-and-copper', '24-Hour Copper Dal Bukhara', 'Whole black urad lentils simmered overnight over dying embers with vine tomatoes and cream.', 340, true, 1, 0, 3, ['comfort', 'signature'], ['comfort', 'celebration'], ['Mains'], ['Black Urad', 'Tomato', 'Cream', 'Butter'], 95, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d8', 'tandoor-and-copper', 'Smoked Chicken Tikka Angara', 'Free-range chicken thighs marinated in hung curd, Kashmiri chilli, and charred over charcoal.', 410, false, 2, 0, 2, ['charcoal', 'protein'], ['spicy', 'celebration'], ['Starters'], ['Chicken', 'Hung Curd', 'Kashmiri Chilli', 'Fenugreek'], 92, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d9', 'tandoor-and-copper', 'Old Delhi Butter Chicken', 'Tandoor-roasted chicken tikka folded into silky makhani gravy with fenugreek dust.', 440, false, 1, 1, 3, ['comfort', 'signature'], ['comfort', 'celebration'], ['Mains'], ['Chicken', 'Tomato', 'Cashew', 'Butter'], 97, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d10', 'tandoor-and-copper', 'Paneer Lababdar', 'Char-grilled cottage cheese cubes in a velvety onion-tomato and roasted coriander gravy.', 360, true, 1, 1, 3, ['comfort', 'rich'], ['comfort'], ['Mains'], ['Paneer', 'Tomato', 'Cashew', 'Coriander'], 89, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d11', 'tandoor-and-copper', 'Chur Chur Garlic Naan', 'Flaky tandoor-baked flatbread brushed with roasted garlic butter and nigella seeds.', 110, true, 0, 0, 2, ['bread'], ['comfort', 'quick-bites'], ['Breads'], ['Refined Flour', 'Garlic', 'Butter', 'Nigella'], 90, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d12', 'tandoor-and-copper', 'Saffron Phirni Earthenware', 'Chilled ground-rice pudding infused with Kashmiri saffron and silver-leaf pistachio.', 175, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'celebration'], ['Desserts'], ['Basmati', 'Milk', 'Saffron', 'Pistachio'], 87, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 3. Karavali Coast House (karavali-coast-house)
  d('d13', 'karavali-coast-house', 'Kundapur Chicken Ghee Roast', 'Byadgi chilli, roasted fenugreek, and pure ghee tossed with tender spiced chicken.', 430, false, 3, 0, 3, ['heirloom', 'spicy', 'signature'], ['spicy', 'celebration'], ['Starters'], ['Chicken', 'Byadgi Chilli', 'Ghee', 'Tamarind'], 96, '/images/dishes/d-coastal.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d14', 'karavali-coast-house', 'Neer Dosa & Coconut Stew', 'Lacy rice-batter crepes paired with a gentle curry-leaf and coconut milk vegetable stew.', 260, true, 1, 0, 1, ['light', 'heirloom'], ['healthy', 'traditional'], ['Mains'], ['Rice', 'Coconut Milk', 'Curry Leaves'], 91, '/images/dishes/d-south.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d15', 'karavali-coast-house', 'Mangalorean Prawn Pulimunchi', 'Wild-caught prawns simmered in a tangy, fiery tamarind and roasted-spice coastal gravy.', 480, false, 3, 0, 2, ['coastal', 'spicy'], ['spicy', 'traditional'], ['Mains'], ['Prawns', 'Tamarind', 'Byadgi Chilli', 'Garlic'], 93, '/images/dishes/d-coastal.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d16', 'karavali-coast-house', 'Kori Rotti & Chicken Curry', 'Crisp sun-dried rice wafers served alongside aromatic Kundapur coconut chicken curry.', 390, false, 2, 0, 2, ['heirloom', 'coastal'], ['traditional', 'comfort'], ['Mains'], ['Rice Wafers', 'Chicken', 'Coconut', 'Spices'], 90, '/images/dishes/d-coastal.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d17', 'karavali-coast-house', 'Kokum & Ginger Cooler', 'Chilled coastal kokum infusion brightened with crushed ginger and black salt.', 120, true, 0, 1, 0, ['light', 'refreshing'], ['healthy', 'quick-bites'], ['Beverages'], ['Kokum', 'Ginger', 'Jaggery'], 84, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d18', 'karavali-coast-house', 'Elaneer Payasam', 'Silky tender-coconut milk pudding studded with soft malai bits and cardamom.', 190, true, 0, 2, 2, ['sweet', 'coastal'], ['sweet', 'comfort'], ['Desserts'], ['Tender Coconut', 'Milk', 'Cardamom'], 92, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 4. Nizam Saffron Hearth (nizam-saffron-hearth)
  d('d19', 'nizam-saffron-hearth', 'Kacchi Gosht Dum Biryani', 'Aged basmati and marinated lamb slow-steamed under pastry seal with saffron and mint.', 490, false, 2, 0, 3, ['biryani', 'heirloom', 'signature'], ['celebration', 'traditional'], ['Mains'], ['Basmati', 'Lamb', 'Saffron', 'Fried Onion'], 98, '/images/dishes/d-biryani.svg', RICE_SIZES, STD_ADDONS_NORTH),
  d('d20', 'nizam-saffron-hearth', 'Subz Zafrani Dum Biryani', 'Seasonal vegetables, paneer, and fragrant basmati layered with rose water and caramelized onions.', 350, true, 2, 0, 2, ['biryani', 'comfort'], ['celebration', 'comfort'], ['Mains'], ['Basmati', 'Paneer', 'Vegetables', 'Saffron'], 89, '/images/dishes/d-biryani.svg', RICE_SIZES, STD_ADDONS_NORTH),
  d('d21', 'nizam-saffron-hearth', 'Mirchi Ka Salan', 'Charred Bhavnagri chillies in a nutty sesame, peanut, and tamarind gravy.', 240, true, 2, 0, 2, ['heirloom', 'spicy'], ['spicy', 'traditional'], ['Mains'], ['Chillies', 'Peanut', 'Sesame', 'Tamarind'], 86, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d22', 'nizam-saffron-hearth', 'Chicken 65 Hyderabadi', 'Crisp curry-leaf tempered chicken bites tossed in garlic-chilli yogurt glaze.', 330, false, 3, 0, 2, ['spicy', 'crispy'], ['spicy', 'quick-bites'], ['Starters'], ['Chicken', 'Curry Leaves', 'Yogurt', 'Red Chilli'], 91, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d23', 'nizam-saffron-hearth', 'Irani Osmania Chai & Biscuit', 'Cardamom-spiced Irani milk tea paired with two warm salted-sweet Osmania biscuits.', 110, true, 0, 2, 1, ['chai', 'snack'], ['quick-bites', 'comfort'], ['Beverages'], ['Assam Tea', 'Condensed Milk', 'Cardamom'], 88, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d24', 'nizam-saffron-hearth', 'Double Ka Meetha', 'Saffron-soaked brioche pudding topped with thick khoya and toasted almonds.', 185, true, 0, 3, 3, ['sweet', 'heirloom'], ['sweet', 'celebration'], ['Desserts'], ['Brioche', 'Saffron', 'Khoya', 'Almonds'], 90, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 5. Hooghly Spice Table (hooghly-spice-table)
  d('d25', 'hooghly-spice-table', 'Shorshe Bhapa Chingri', 'Prawns steamed in pungent Bengal yellow-mustard paste, green chilli, and cold-pressed mustard oil.', 470, false, 2, 0, 2, ['heirloom', 'coastal'], ['traditional', 'spicy'], ['Mains'], ['Prawns', 'Mustard', 'Green Chilli', 'Coconut'], 92, '/images/dishes/d-coastal.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d26', 'hooghly-spice-table', 'Kosha Mangsho & Luchi', 'Slow-caramelized mutton curry rich with whole spices, served with four puffed luchis.', 460, false, 2, 0, 3, ['heirloom', 'comfort'], ['comfort', 'celebration', 'traditional'], ['Mains'], ['Mutton', 'Onion', 'Garam Masala', 'Flour'], 94, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d27', 'hooghly-spice-table', 'Mochar Chop', 'Crisp spiced banana-blossom croquettes with roasted cumin and kasundi mustard dip.', 230, true, 1, 0, 2, ['heirloom', 'crispy'], ['quick-bites', 'traditional'], ['Starters'], ['Banana Blossom', 'Potato', 'Kasundi'], 84, '/images/dishes/d-chaat.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d28', 'hooghly-spice-table', 'Cholar Dal & Gobindobhog Rice', 'Sweet-spiced Bengal gram dal with coconut slivers and fragrant short-grain rice.', 280, true, 1, 1, 2, ['comfort', 'heirloom'], ['comfort', 'traditional'], ['Mains'], ['Chana Dal', 'Coconut', 'Gobindobhog Rice'], 86, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d29', 'hooghly-spice-table', 'Aam Pora Shorbot', 'Smoky charred green-mango cooler with roasted cumin and mint.', 125, true, 0, 1, 0, ['light', 'refreshing'], ['healthy', 'quick-bites'], ['Beverages'], ['Raw Mango', 'Cumin', 'Mint'], 83, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d30', 'hooghly-spice-table', 'Nolen Gur Baked Rosogolla', 'Warm caramelized date-palm jaggery baked over spongy cottage-cheese dumplings.', 180, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'celebration'], ['Desserts'], ['Chhena', 'Nolen Gur', 'Cardamom'], 95, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 6. Marwar Courtyard (marwar-courtyard)
  d('d31', 'marwar-courtyard', 'Royal Dal Baati Churma', 'Fire-baked wheat baatis crushed in ghee with panchmel dal and almond churma.', 360, true, 1, 1, 3, ['heirloom', 'signature'], ['traditional', 'celebration', 'comfort'], ['Mains'], ['Whole Wheat', 'Five Lentils', 'Ghee', 'Jaggery'], 95, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d32', 'marwar-courtyard', 'Jodhpuri Mirchi Vada', 'Stuffed spiced potato-coated green chillies served with tamarind-date chutney.', 165, true, 2, 0, 2, ['spicy', 'snack'], ['quick-bites', 'spicy'], ['Starters'], ['Green Chilli', 'Besan', 'Potato', 'Fennel'], 88, '/images/dishes/d-chaat.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d33', 'marwar-courtyard', 'Gatte Ki Sabzi & Bajra Roti', 'Steamed gram-flour dumplings simmered in spiced yogurt gravy with pearl-millet flatbread.', 310, true, 2, 0, 2, ['heirloom'], ['traditional', 'comfort'], ['Mains'], ['Besan', 'Yogurt', 'Bajra', 'Asafoetida'], 87, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d34', 'marwar-courtyard', 'Ker Sangri & Khoba Roti', 'Desert berries and beans sautéed with dry mango and served with pinched ghee roti.', 330, true, 2, 0, 2, ['heirloom'], ['traditional'], ['Mains'], ['Ker', 'Sangri', 'Whole Wheat', 'Ghee'], 85, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d35', 'marwar-courtyard', 'Kesar Chaas Matka', 'Chilled spiced buttermilk churned with saffron, mint, and roasted jeera.', 105, true, 0, 0, 1, ['light', 'refreshing'], ['healthy', 'traditional'], ['Beverages'], ['Yogurt', 'Saffron', 'Cumin', 'Mint'], 86, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d36', 'marwar-courtyard', 'Malai Ghevar Tart', 'Honeycomb-crisp festive disc topped with saffron malai and slivered pistachios.', 210, true, 0, 3, 3, ['sweet', 'celebration'], ['sweet', 'celebration'], ['Desserts'], ['Flour', 'Ghee', 'Malai', 'Pistachio'], 92, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 7. Baan & Bamboo (baan-and-bamboo)
  d('d37', 'baan-and-bamboo', 'Truffle Edamame Crystal Dumplings', 'Translucent steamed parcels filled with crushed edamame, water chestnut, and truffle oil.', 320, true, 0, 0, 1, ['light', 'signature'], ['healthy', 'quick-bites'], ['Starters'], ['Edamame', 'Water Chestnut', 'Truffle Oil'], 92, '/images/dishes/d-asian.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d38', 'baan-and-bamboo', 'Sichuan Chilli Oil Dan Dan Noodles', 'Hand-pulled wheat noodles tossed in numbing peppercorn, sesame paste, and crispy chilli oil.', 370, true, 3, 0, 2, ['spicy', 'wok'], ['spicy', 'comfort'], ['Mains'], ['Wheat Noodles', 'Sichuan Pepper', 'Sesame', 'Chilli Oil'], 93, '/images/dishes/d-asian.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d39', 'baan-and-bamboo', 'Bangkok Crispy Basil Chicken', 'Wok-seared minced chicken with bird’s eye chilli, holy basil, and jasmine rice.', 410, false, 3, 0, 2, ['spicy', 'wok'], ['spicy'], ['Mains'], ['Chicken', 'Holy Basil', 'Bird Chilli', 'Jasmine Rice'], 91, '/images/dishes/d-asian.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d40', 'baan-and-bamboo', 'Charred Ginger Miso Ramen', 'Slow-simmered shiitake-kombu broth with ramen noodles, charred bok choy, and soft egg.', 440, false, 1, 0, 2, ['comfort', 'broth'], ['comfort'], ['Mains'], ['Miso', 'Shiitake', 'Noodles', 'Bok Choy'], 90, '/images/dishes/d-asian.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d41', 'baan-and-bamboo', 'Yuzu & Lemongrass Iced Tea', 'Brewed oolong tea lifted with Japanese yuzu citrus and bruised lemongrass.', 145, true, 0, 1, 0, ['light', 'refreshing'], ['healthy', 'quick-bites'], ['Beverages'], ['Oolong', 'Yuzu', 'Lemongrass'], 85, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d42', 'baan-and-bamboo', 'Mango Sticky Rice Parcel', 'Warm coconut-infused glutinous rice with ripe Alphonso mango and toasted sesame.', 240, true, 0, 3, 2, ['sweet'], ['sweet', 'celebration'], ['Desserts'], ['Sticky Rice', 'Coconut Cream', 'Alphonso Mango'], 94, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 8. Forno Atelier (forno-atelier)
  d('d43', 'forno-atelier', 'Burrata & San Marzano Margherita', '72-hour sourdough crust blistered in oak fire with creamy burrata and sweet basil.', 520, true, 0, 0, 2, ['wood-fired', 'signature'], ['comfort', 'celebration'], ['Mains'], ['Sourdough', 'San Marzano', 'Burrata', 'Basil'], 96, '/images/dishes/d-italian.svg', PIZZA_SIZES, STD_ADDONS_GLOBAL),
  d('d44', 'forno-atelier', 'Diavola Pepperoni & Hot Honey', 'Spicy artisanal pepperoni, fior di latte, Calabrian chilli, and wildflower hot honey.', 590, false, 2, 1, 3, ['wood-fired', 'spicy'], ['spicy', 'celebration'], ['Mains'], ['Sourdough', 'Pepperoni', 'Mozzarella', 'Hot Honey'], 94, '/images/dishes/d-italian.svg', PIZZA_SIZES, STD_ADDONS_GLOBAL),
  d('d45', 'forno-atelier', 'Truffle Mushroom Tagliatelle', 'Fresh egg ribbons tossed with wild porcini, roasted garlic butter, and aged parmigiano.', 480, true, 0, 0, 3, ['comfort', 'rich'], ['comfort'], ['Mains'], ['Egg Pasta', 'Porcini', 'Butter', 'Parmigiano'], 90, '/images/dishes/d-italian.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d46', 'forno-atelier', 'Garlic Rosemary Focaccia', 'Cloud-soft olive oil focaccia with flaky sea salt and roasted garlic confit.', 210, true, 0, 0, 1, ['bread', 'snack'], ['quick-bites', 'comfort'], ['Breads'], ['Olive Oil', 'Rosemary', 'Sea Salt'], 87, '/images/dishes/d-italian.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d47', 'forno-atelier', 'Sicilian Blood Orange Soda', 'Sparkling artisanal blood orange spritz with rosemary sprig.', 155, true, 0, 1, 0, ['light', 'refreshing'], ['quick-bites'], ['Beverages'], ['Blood Orange', 'Sparkling Water'], 82, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d48', 'forno-atelier', 'Espresso Mascarpone Tiramisu', 'Savoiardi biscuits soaked in single-origin espresso layered with whipped mascarpone.', 290, true, 0, 3, 3, ['sweet', 'signature'], ['sweet', 'celebration'], ['Desserts'], ['Mascarpone', 'Espresso', 'Cocoa'], 95, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 9. Guntur Fire Pot (guntur-fire-pot)
  d('d49', 'guntur-fire-pot', 'Guntur Chilli Chicken Fry', 'Dry-roasted boneless chicken tossed in fiery Guntur red chilli, garlic, and curry leaves.', 360, false, 3, 0, 2, ['spicy', 'signature'], ['spicy'], ['Starters'], ['Chicken', 'Guntur Chilli', 'Curry Leaves', 'Garlic'], 94, '/images/dishes/d-coastal.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d50', 'guntur-fire-pot', 'Gongura Mutton & Steamed Rice', 'Tangy sorrel-leaf mutton curry paired with steaming sona masoori rice and ghee.', 440, false, 3, 0, 3, ['spicy', 'heirloom'], ['spicy', 'traditional'], ['Mains'], ['Mutton', 'Gongura Leaves', 'Rice', 'Ghee'], 92, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d51', 'guntur-fire-pot', 'Pesarattu Upma', 'Crisp green-moong crepe stuffed with ginger-spiced semolina upma and ginger chutney.', 195, true, 1, 0, 1, ['light', 'heirloom'], ['healthy', 'traditional'], ['Mains'], ['Green Moong', 'Semolina', 'Ginger'], 87, '/images/dishes/d-south.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d52', 'guntur-fire-pot', 'Mudda Pappu & Avakaya Rice', 'Comforting ghee-topped toor dal rice served with fiery mango avakaya pickle.', 240, true, 2, 0, 2, ['comfort', 'heirloom'], ['comfort', 'traditional'], ['Mains'], ['Toor Dal', 'Rice', 'Mango Pickle', 'Ghee'], 89, '/images/dishes/d-south.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d53', 'guntur-fire-pot', 'Nannari Sarbath', 'Cooling wild sarsaparilla root cooler with fresh lime and basil seeds.', 110, true, 0, 2, 0, ['refreshing', 'traditional'], ['quick-bites', 'healthy'], ['Beverages'], ['Nannari Syrup', 'Lime', 'Sabja Seeds'], 84, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d54', 'guntur-fire-pot', 'Pootharekulu Crisp Rolls', 'Paper-thin rice starch wafers folded with melted ghee, jaggery, and crushed pistachios.', 170, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'traditional'], ['Desserts'], ['Rice Starch', 'Jaggery', 'Ghee', 'Pistachio'], 88, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 10. Cardamom & Crumb (cardamom-and-crumb)
  d('d49b', 'cardamom-and-crumb', 'Saffron Rose Tres Leches', 'Three-milk sponge soaked in Kashmiri saffron and rose cream, topped with pistachios.', 295, true, 0, 3, 3, ['sweet', 'signature'], ['sweet', 'celebration'], ['Desserts'], ['Milk', 'Saffron', 'Rose Water', 'Pistachio'], 97, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),
  d('d50b', 'cardamom-and-crumb', 'Cardamom Knotted Brioche', 'Flaky laminated morning bun glazed with freshly cracked green cardamom syrup.', 175, true, 0, 2, 2, ['bakery', 'sweet'], ['sweet', 'quick-bites'], ['Breads'], ['Butter', 'Cardamom', 'Flour'], 91, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),
  d('d51b', 'cardamom-and-crumb', 'Dark Chocolate Sea Salt Tart', '70% single-origin Malabar cacao ganache in crisp cocoa shortcrust.', 260, true, 0, 2, 3, ['sweet', 'signature'], ['sweet', 'celebration'], ['Desserts'], ['Malabar Cacao', 'Cream', 'Sea Salt'], 94, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),
  d('d52b', 'cardamom-and-crumb', 'Avocado & Chilli Sourdough Toast', 'Country sourdough topped with smashed avocado, pickled shallots, and sesame dukkah.', 280, true, 1, 0, 1, ['light', 'bakery'], ['healthy', 'quick-bites'], ['Starters'], ['Sourdough', 'Avocado', 'Dukkah'], 86, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d53b', 'cardamom-and-crumb', 'Iced Vanilla Bean Cold Brew', '18-hour steeped Chikmagalur cold brew swirled with Madagascar vanilla cream.', 185, true, 0, 1, 1, ['coffee'], ['quick-bites'], ['Beverages'], ['Cold Brew', 'Vanilla', 'Milk'], 90, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d54b', 'cardamom-and-crumb', 'Burnt Basque Cheesecake', 'Caramelized crust with molten vanilla-bean cheesecake centre.', 310, true, 0, 2, 3, ['sweet', 'comfort'], ['sweet', 'comfort'], ['Desserts'], ['Cream Cheese', 'Vanilla', 'Cream'], 95, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 11. Millet & Meadow (millet-and-meadow)
  d('d55', 'millet-and-meadow', 'Foxtail Millet Harvest Bowl', 'Warm foxtail millet with roasted sweet potato, charred broccoli, tahini, and pomegranate.', 320, true, 0, 0, 1, ['light', 'healthy', 'signature'], ['healthy', 'comfort'], ['Mains'], ['Foxtail Millet', 'Sweet Potato', 'Broccoli', 'Tahini'], 92, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d56', 'millet-and-meadow', 'Ragi & Herb Paneer Tikka Bowl', 'Tandoor-grilled herb paneer over finger-millet pilaf with mint-cashew dressing.', 340, true, 1, 0, 1, ['healthy', 'protein'], ['healthy'], ['Mains'], ['Paneer', 'Ragi', 'Mint', 'Cashew'], 89, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d57', 'millet-and-meadow', 'Moong Dal & Spinach Khichdi', 'Light comforting pot of split yellow moong, baby spinach, and tempered cumin.', 250, true, 0, 0, 1, ['light', 'comfort'], ['healthy', 'comfort'], ['Mains'], ['Moong Dal', 'Spinach', 'Cumin', 'Ghee'], 88, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d58', 'millet-and-meadow', 'Crisp Lotus Stem & Sesame Salad', 'Lightly tossed lotus stem ribbons with microgreens and ginger-lime vinaigrette.', 235, true, 1, 0, 0, ['light', 'crispy'], ['healthy', 'quick-bites'], ['Starters'], ['Lotus Stem', 'Sesame', 'Lime'], 84, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d59', 'millet-and-meadow', 'Turmeric & Ginger Wellness Shot', 'Cold-pressed raw turmeric, ginger, black pepper, and Valencia orange.', 135, true, 1, 0, 0, ['light', 'healthy'], ['healthy'], ['Beverages'], ['Turmeric', 'Ginger', 'Orange'], 82, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d60', 'millet-and-meadow', 'Chia & Fig Coconut Parfait', 'Organic chia pudding layered with caramelized figs and toasted pumpkin seeds.', 210, true, 0, 2, 1, ['healthy', 'sweet'], ['healthy', 'sweet'], ['Desserts'], ['Chia', 'Coconut Milk', 'Fig'], 87, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 12. Chai & Chaat Studio (chai-and-chaat-studio)
  d('d61', 'chai-and-chaat-studio', 'Avocado Papdi Chaat', 'Crisp whole-wheat discs topped with spiced avocado, whipped dahi, tamarind, and sev.', 195, true, 1, 1, 2, ['chaat', 'signature'], ['quick-bites'], ['Starters'], ['Papdi', 'Avocado', 'Yogurt', 'Tamarind'], 95, '/images/dishes/d-chaat.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d62', 'chai-and-chaat-studio', 'Old Delhi Aloo Tikki Chole', 'Ghee-griddled potato patties smothered in spiced chickpeas and mint chutney.', 185, true, 2, 0, 2, ['chaat', 'comfort'], ['quick-bites', 'comfort'], ['Starters'], ['Potato', 'Chickpeas', 'Mint', 'Tamarind'], 92, '/images/dishes/d-chaat.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d63', 'chai-and-chaat-studio', 'Bombay Vada Pav Trio', 'Three soft ladi pavs stuffed with garlic-chutney potato vadas and fried chillies.', 160, true, 2, 0, 2, ['snack', 'spicy'], ['quick-bites', 'spicy'], ['Mains'], ['Pav', 'Potato', 'Garlic Chutney'], 93, '/images/dishes/d-chaat.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d64', 'chai-and-chaat-studio', 'Bun Maska & Jam', 'Warm pillowy sweet bun slathered with whipped white butter and plum jam.', 115, true, 0, 2, 2, ['snack', 'comfort'], ['quick-bites', 'comfort'], ['Breads'], ['Brioche Bun', 'White Butter', 'Plum Jam'], 89, '/images/dishes/d-chaat.svg', STD_SIZES, []),
  d('d65', 'chai-and-chaat-studio', 'Kulhad Adrak Masala Chai', 'Simmered Assam CTC tea infused with crushed ginger, cardamom, and cloves.', 85, true, 0, 1, 1, ['chai', 'signature'], ['comfort', 'quick-bites'], ['Beverages'], ['Assam Tea', 'Ginger', 'Cardamom', 'Milk'], 96, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d66', 'chai-and-chaat-studio', 'Warm Saffron Jalebi & Rabri', 'Crisp fermented coils soaked in saffron syrup served with chilled thick rabri.', 175, true, 0, 3, 3, ['sweet', 'traditional'], ['sweet', 'celebration'], ['Desserts'], ['Flour', 'Saffron', 'Rabri'], 94, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 13. Deccan Clay Oven (deccan-clay-oven)
  d('d67', 'deccan-clay-oven', 'Pathar Ka Gosht', 'Stone-seared lamb escalopes marinated in black-stone flower, raw papaya, and warm spices.', 470, false, 2, 0, 3, ['heirloom', 'charcoal'], ['celebration', 'spicy'], ['Starters'], ['Lamb', 'Stone Flower', 'Ghee'], 91, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d68', 'deccan-clay-oven', 'Shahi Haleem Bowl', 'Slow-pounded wheat, lentils, and tender lamb finished with fried onions, mint, and ghee.', 390, false, 1, 0, 3, ['heirloom', 'comfort'], ['comfort', 'traditional', 'celebration'], ['Mains'], ['Cracked Wheat', 'Lamb', 'Ghee', 'Cashews'], 94, '/images/dishes/d-biryani.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d69', 'deccan-clay-oven', 'Baghara Baingan & Biryani Rice', 'Baby aubergines in roasted peanut-coconut masala served with aromatic baghara rice.', 310, true, 2, 0, 2, ['heirloom'], ['traditional', 'comfort'], ['Mains'], ['Aubergine', 'Peanut', 'Sesame', 'Basmati'], 87, '/images/dishes/d-biryani.svg', RICE_SIZES, STD_ADDONS_NORTH),
  d('d70', 'deccan-clay-oven', 'Reshmi Chicken Seekh', 'Velvety minced chicken skewers grilled with ginger, coriander, and white pepper.', 350, false, 1, 0, 2, ['charcoal'], ['quick-bites', 'celebration'], ['Starters'], ['Chicken', 'Ginger', 'Coriander'], 88, '/images/dishes/d-north.svg', STD_SIZES, STD_ADDONS_NORTH),
  d('d71', 'deccan-clay-oven', 'Zafrani Badam Milk', 'Chilled almond-saffron milk garnished with rose petals and crushed pistachios.', 140, true, 0, 2, 2, ['sweet', 'rich'], ['sweet', 'comfort'], ['Beverages'], ['Almonds', 'Milk', 'Saffron'], 85, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d72', 'deccan-clay-oven', 'Qubani Ka Meetha', 'Slow-stewed Hunza apricots topped with fresh malai cream.', 185, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'traditional'], ['Desserts'], ['Dried Apricots', 'Malai', 'Almonds'], 90, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 14. Olive & Sumac (olive-and-sumac)
  d('d73', 'olive-and-sumac', 'Whipped Labneh & Za’atar Pita', 'Strained yogurt drizzled with extra-virgin olive oil, sumac, and warm wood-fired pita.', 260, true, 0, 0, 1, ['light', 'mezze'], ['healthy', 'quick-bites'], ['Starters'], ['Labneh', 'Zaatar', 'Olive Oil', 'Pita'], 90, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d74', 'olive-and-sumac', 'Charred Cauliflower Shawarma Bowl', 'Sumac-roasted cauliflower over herbed quinoa, pickled turnips, and garlic toum.', 350, true, 1, 0, 1, ['light', 'healthy'], ['healthy'], ['Mains'], ['Cauliflower', 'Quinoa', 'Toum', 'Sumac'], 91, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d75', 'olive-and-sumac', 'Harissa Grilled Chicken Skewers', 'Smoky rose-harissa chicken thighs served with saffron rice and fattoush crunch.', 420, false, 2, 0, 2, ['grill', 'spicy'], ['spicy', 'celebration'], ['Mains'], ['Chicken', 'Harissa', 'Saffron Rice'], 92, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d76', 'olive-and-sumac', 'Crisp Herb Falafel Wrap', 'Parsley-chickpea falafel wrapped in flatbread with tahini and pickled cucumber.', 250, true, 1, 0, 1, ['light', 'snack'], ['quick-bites', 'healthy'], ['Mains'], ['Chickpeas', 'Parsley', 'Tahini'], 88, '/images/dishes/d-healthy.svg', STD_SIZES, STD_ADDONS_GLOBAL),
  d('d77', 'olive-and-sumac', 'Mint & Pomegranate Lemonade', 'Pressed lemon cooler muddled with garden mint and ruby pomegranate.', 135, true, 0, 1, 0, ['light', 'refreshing'], ['healthy', 'quick-bites'], ['Beverages'], ['Lemon', 'Pomegranate', 'Mint'], 86, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d78', 'olive-and-sumac', 'Pistachio Orange Blossom Baklava', 'Crisp filo layers filled with roasted pistachios and orange-blossom honey.', 230, true, 0, 3, 2, ['sweet'], ['sweet', 'celebration'], ['Desserts'], ['Filo', 'Pistachio', 'Honey'], 91, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 15. Malabar Pepper Mill (malabar-pepper-mill)
  d('d79', 'malabar-pepper-mill', 'Tellicherry Pepper Chicken Roast', 'Crushed black peppercorns, caramelized shallots, and curry leaves slow-roasted with chicken.', 395, false, 3, 0, 2, ['spicy', 'heirloom'], ['spicy', 'traditional'], ['Starters'], ['Chicken', 'Tellicherry Pepper', 'Shallots'], 94, '/images/dishes/d-coastal.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d80', 'malabar-pepper-mill', 'Lacy Appam & Vegetable Stew', 'Fermented coconut-toddy hoppers served with cardamom-scented coconut milk stew.', 270, true, 0, 1, 1, ['light', 'heirloom'], ['comfort', 'healthy', 'traditional'], ['Mains'], ['Rice', 'Coconut Milk', 'Cardamom'], 92, '/images/dishes/d-south.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d81', 'malabar-pepper-mill', 'Malabar Prawn Moilee', 'Golden turmeric and coconut-milk prawn curry tempered with mustard seeds and ginger.', 460, false, 1, 0, 2, ['coastal', 'comfort'], ['comfort', 'traditional'], ['Mains'], ['Prawns', 'Coconut Milk', 'Turmeric', 'Ginger'], 93, '/images/dishes/d-coastal.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d82', 'malabar-pepper-mill', 'Flaky Coin Parotta (3 pcs)', 'Hand-tossed, layered Malabar flatbreads crisp on the edges and soft inside.', 120, true, 0, 0, 2, ['bread'], ['comfort', 'quick-bites'], ['Breads'], ['Flour', 'Ghee'], 91, '/images/dishes/d-south.svg', STD_SIZES, STD_ADDONS_SOUTH),
  d('d83', 'malabar-pepper-mill', 'Spiced Sulaimani Black Tea', 'Amber black tea steeped with cardamom, cinnamon, and a squeeze of fresh lime.', 80, true, 0, 1, 0, ['light', 'chai'], ['healthy', 'quick-bites'], ['Beverages'], ['Black Tea', 'Lime', 'Cardamom'], 87, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d84', 'malabar-pepper-mill', 'Ada Pradhaman', 'Traditional Kerala rice-flake payasam simmered in jaggery and rich coconut milk.', 175, true, 0, 3, 2, ['sweet', 'heirloom'], ['sweet', 'traditional', 'celebration'], ['Desserts'], ['Rice Ada', 'Jaggery', 'Coconut Milk'], 90, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),

  // 16. Saffron & Pistachio (saffron-and-pistachio)
  d('d85', 'saffron-and-pistachio', 'Matka Malai Kulfi', 'Slow-reduced milk kulfi set in terracotta pots with pistachio and rose petals.', 155, true, 0, 3, 3, ['sweet', 'signature'], ['sweet', 'traditional'], ['Desserts'], ['Reduced Milk', 'Pistachio', 'Saffron'], 95, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),
  d('d86', 'saffron-and-pistachio', 'Warm Gajar Halwa Tart', 'Winter red-carrot fudge baked into a crisp butter tart with khoya crumble.', 225, true, 0, 3, 3, ['sweet', 'comfort'], ['sweet', 'comfort'], ['Desserts'], ['Red Carrots', 'Ghee', 'Khoya'], 92, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),
  d('d87', 'saffron-and-pistachio', 'Kesar Rasmalai Duo', 'Soft chhena medallions steeped in chilled saffron-cardamom milk.', 165, true, 0, 3, 2, ['sweet', 'celebration'], ['sweet', 'celebration'], ['Desserts'], ['Chhena', 'Saffron', 'Milk'], 94, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),
  d('d88', 'saffron-and-pistachio', 'Pistachio Kunafa Bite', 'Crisp kataifi pastry layered with molten sweet cheese and rose-pistachio syrup.', 260, true, 0, 3, 3, ['sweet', 'crispy'], ['sweet', 'celebration'], ['Desserts'], ['Kataifi', 'Cheese', 'Pistachio'], 91, '/images/dishes/d-dessert.svg', STD_SIZES, STD_ADDONS_SWEET),
  d('d89', 'saffron-and-pistachio', 'Rose & Cardamom Falooda', 'Chilled rose milk layered with vermicelli, sabja seeds, and malai kulfi.', 195, true, 0, 3, 2, ['sweet', 'refreshing'], ['sweet', 'quick-bites'], ['Beverages'], ['Rose Syrup', 'Vermicelli', 'Kulfi'], 90, '/images/dishes/d-chai.svg', STD_SIZES, []),
  d('d90', 'saffron-and-pistachio', 'Roasted Makhana & Badam Brittle', 'Crisp caramelized foxnuts and almonds dusted with Himalayan pink salt and cardamom.', 145, true, 0, 2, 1, ['snack', 'sweet'], ['quick-bites', 'sweet'], ['Starters'], ['Makhana', 'Almonds', 'Jaggery'], 86, '/images/dishes/d-chaat.svg', STD_SIZES, STD_ADDONS_SWEET),
];

export function getDishesByRestaurant(restaurantId) {
  return DISHES.filter((dish) => dish.restaurantId === restaurantId);
}

export function getDishById(id) {
  return DISHES.find((dish) => dish.id === id) || null;
}
