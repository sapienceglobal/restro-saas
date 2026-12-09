/* =====================================================================
   Sapience RestaurantCloud — Storefront theme library (30 themes)
   Each theme = brand + cuisine + palette + type + layout variants + menu.
   Photos: Unsplash (free licence), stored in assets/img/themes/<img>/.
   ===================================================================== */
(function () {
  const S = window.S;
  const it = (n, d, p, img, cat, o = {}) => ({ n, d, p, img, cat, ...o });
  S.THEMES = [
    {
      id: 'masala', name: 'Masala House', cuisine: 'Indian', img: 'indian', tagline: 'Royal Indian kitchen',
      headline: 'Slow-cooked curries, tandoor fire & real spice.', sub: 'Hand-ground masalas, clay-oven breads and dum biryani sealed the old way. Delivery, pickup or dine with us.',
      fd: "'Yeseva One', Georgia, serif", fdw: 400, fb: "'Mulish', system-ui, sans-serif",
      c: { bg: '#FBF6EF', surface: '#FFFFFF', soft: '#F7E8E2', ink: '#2A1612', ink2: '#5B4640', muted: '#8A7770', line: '#EEDDD3', pri: '#7A1420', priInk: '#FFFFFF', acc: '#F2B33D', accInk: '#2A1612', dark: '#1B0D0A' },
      r: 18, btn: 'pill', up: false, hero: 'photo-dark', card: 'row', nav: 'dark', cat: 'round', tab: 'brand',
      promo: { t: 'Flat 25% off your first order', code: 'NAMASTE25', min: 'Min. order $40' },
      addr: '1182 Lexington Ave, New York', phone: '(212) 555-0148', hours: '11:30 AM – 11:00 PM', rating: 4.8, reviews: 2140,
      cats: [['Starters', 'd4'], ['Tandoor', 'd5'], ['Curries', 'd1'], ['Biryani', 'd2'], ['Breads', 'd3'], ['Desserts', 'd7'], ['Drinks', 'd6']],
      menu: [it('Butter Chicken', 'Tandoor-charred chicken in a velvety tomato-fenugreek makhani', 16.95, 'd1', 'Curries', { spice: 1, tag: 'Bestseller' }), it('Hyderabadi Dum Biryani', 'Aged basmati, saffron and slow-sealed goat, with raita', 18.5, 'd2', 'Biryani', { spice: 2, tag: "Chef's pick" }), it('Garlic Naan', 'Clay-oven flatbread, roasted garlic, cultured butter', 3.95, 'd3', 'Breads', { veg: 1 }), it('Punjabi Samosa (2)', 'Flaky pastry, spiced potato & peas, tamarind chutney', 6.5, 'd4', 'Starters', { veg: 1 }), it('Paneer Tikka', 'Charred cottage cheese, peppers, mint-coriander chutney', 14.95, 'd5', 'Tandoor', { veg: 1, spice: 2 }), it('Mango Lassi', 'Alphonso mango, churned yogurt, cardamom', 5.5, 'd6', 'Drinks', { veg: 1 }), it('Gulab Jamun', 'Warm milk dumplings in rose-cardamom syrup', 6.5, 'd7', 'Desserts', { veg: 1 }), it('Dal Makhani', 'Black lentils simmered overnight with butter & cream', 13.95, 'd8', 'Curries', { veg: 1 })],
    },
    {
      id: 'trattoria', name: 'Trattoria Nonna', cuisine: 'Italian', img: 'italian', tagline: 'Cucina di famiglia',
      headline: 'Fresh pasta every morning. Wood-fired every night.', sub: 'Three generations of recipes from Emilia-Romagna, made by hand on Bleecker Street since 1987.',
      fd: "'Cormorant Garamond', Georgia, serif", fdw: 600, fb: "'Lato', system-ui, sans-serif",
      c: { bg: '#F6F1E7', surface: '#FFFDF8', soft: '#EFE6D3', ink: '#2B2A26', ink2: '#55524A', muted: '#857F73', line: '#E4D9C3', pri: '#B3342A', priInk: '#FFFFFF', acc: '#5E7A3A', accInk: '#FFFFFF', dark: '#22201B' },
      r: 6, btn: 'square', up: false, hero: 'editorial', card: 'photo', nav: 'light', cat: 'tile', tab: 'light',
      promo: { t: 'Pasta Tuesday — second plate half price', code: 'NONNA50', min: 'Tuesdays only' },
      addr: '214 Bleecker St, New York', phone: '(212) 555-0187', hours: '12:00 PM – 10:30 PM', rating: 4.7, reviews: 1860,
      cats: [['Antipasti', 'd5'], ['Pizza', 'd1'], ['Pasta', 'd2'], ['Risotto', 'd4'], ['Dolci', 'd6'], ['Caffè', 'd8']],
      menu: [it('Margherita DOP', 'San Marzano, fior di latte, basil, 72-hour dough', 15, 'd1', 'Pizza', { veg: 1, tag: 'Classico' }), it('Spaghetti alla Carbonara', 'Guanciale, pecorino romano, egg yolk, black pepper', 18, 'd2', 'Pasta', { tag: 'Bestseller' }), it('Lasagne al Forno', 'Seven layers, slow ragù bolognese, béchamel', 19, 'd3', 'Pasta'), it('Risotto ai Funghi', 'Carnaroli rice, porcini, aged parmigiano', 21, 'd4', 'Risotto', { veg: 1 }), it('Bruschetta Classica', 'Grilled sourdough, heirloom tomato, garlic, basil', 9, 'd5', 'Antipasti', { veg: 1 }), it('Tiramisù della Nonna', 'Mascarpone, espresso, savoiardi, cocoa', 9, 'd6', 'Dolci', { veg: 1 }), it('Caprese di Bufala', 'Buffalo mozzarella, tomato, basil oil', 13, 'd7', 'Antipasti', { veg: 1 }), it('Espresso', 'Single-origin, pulled ristretto', 3.5, 'd8', 'Caffè', { veg: 1 })],
    },
    {
      id: 'kiku', name: 'Kiku Omakase', cuisine: 'Japanese', img: 'sushi', tagline: 'Sushi · Ramen · Sake',
      headline: 'Fish flown in from Toyosu. Rice seasoned by hand.', sub: 'Counter omakase, hand rolls and 18-hour tonkotsu in a quiet room on 2nd Avenue.',
      fd: "'Shippori Mincho', Georgia, serif", fdw: 700, fb: "'Zen Kaku Gothic New', system-ui, sans-serif",
      c: { bg: '#0E0E0F', surface: '#18181A', soft: '#222225', ink: '#F3EEE6', ink2: '#CFC8BD', muted: '#9C958C', line: '#2C2C2F', pri: '#D7263D', priInk: '#FFFFFF', acc: '#C9A86A', accInk: '#0E0E0F', dark: '#000000' },
      r: 4, btn: 'square', up: false, dark: 1, hero: 'centered', card: 'overlay', nav: 'glass', cat: 'tile', tab: 'dark',
      promo: { t: 'Omakase for two — complimentary sake', code: 'KANPAI', min: 'Thu–Sat' },
      addr: '512 2nd Ave, New York', phone: '(212) 555-0120', hours: '5:30 PM – 11:30 PM', rating: 4.9, reviews: 980,
      cats: [['Nigiri', 'd1'], ['Maki', 'd2'], ['Ramen', 'd3'], ['Sashimi', 'd4'], ['Small plates', 'd5'], ['Sweets', 'd8']],
      menu: [it('Nigiri Moriawase', "Chef's selection of eight nigiri, seasonal fish", 26, 'd1', 'Nigiri', { tag: 'Omakase' }), it('Dragon Roll', 'Shrimp tempura, avocado, eel, tobiko', 17, 'd2', 'Maki', { tag: 'Popular' }), it('Tonkotsu Ramen', '18-hour pork broth, chashu, ajitama, nori', 18, 'd3', 'Ramen', { spice: 1 }), it('Sashimi Selection', 'Otoro, salmon, hamachi, scallop — 12 pieces', 29, 'd4', 'Sashimi'), it('Pork Gyoza (6)', 'Pan-fried dumplings, black vinegar dip', 9, 'd5', 'Small plates'), it('Ebi Tempura', 'Tiger prawns, light batter, tentsuyu', 14, 'd6', 'Small plates'), it('Matcha Latte', 'Ceremonial Uji matcha, oat milk', 6, 'd7', 'Sweets', { veg: 1 }), it('Mochi Trio', 'Yuzu, black sesame, strawberry', 8, 'd8', 'Sweets', { veg: 1 })],
    },
    {
      id: 'smoke', name: 'Smoke & Oak', cuisine: 'BBQ smokehouse', img: 'bbq', tagline: 'Texas-style · post oak',
      headline: 'Fourteen hours over post oak. Sold out when it’s gone.', sub: 'Central-Texas brisket, St. Louis ribs and scratch sides from our Brooklyn pit.',
      fd: "'Bebas Neue', Impact, sans-serif", fdw: 400, fb: "'Barlow', system-ui, sans-serif",
      c: { bg: '#16130F', surface: '#221D18', soft: '#2C251F', ink: '#F4ECE1', ink2: '#D6CBBD', muted: '#A39788', line: '#3A3129', pri: '#E2572B', priInk: '#FFFFFF', acc: '#F2B33D', accInk: '#16130F', dark: '#0B0907' },
      r: 10, btn: 'square', up: true, dark: 1, hero: 'photo-dark', card: 'photo', nav: 'dark', cat: 'tile', tab: 'dark',
      promo: { t: 'Pitmaster platter for 4 — free sides', code: 'PITBOSS', min: 'Weekends' },
      addr: '88 Wythe Ave, Brooklyn', phone: '(718) 555-0163', hours: '12:00 PM – 10:00 PM', rating: 4.8, reviews: 3120,
      cats: [['Meats', 'd1'], ['Ribs', 'd2'], ['Sandwiches', 'd3'], ['Wings', 'd4'], ['Sides', 'd5'], ['Drinks', 'd8']],
      menu: [it('Texas Brisket ½ lb', 'Salt & pepper bark, 14 hours over post oak', 19, 'd1', 'Meats', { tag: 'Pit favourite' }), it('St. Louis Ribs', 'Half rack, sweet heat glaze', 26, 'd2', 'Ribs', { spice: 1 }), it('Pulled Pork Sandwich', 'Carolina vinegar slaw, potato bun', 15, 'd3', 'Sandwiches'), it('Smoked Wings (8)', 'Hickory smoke, Alabama white sauce', 14, 'd4', 'Wings', { spice: 2 }), it('Mac & Cheese', 'Three cheese, smoked breadcrumb', 7, 'd5', 'Sides', { veg: 1 }), it('Honey Cornbread', 'Cast-iron baked, whipped honey butter', 5, 'd6', 'Sides', { veg: 1 }), it('Creamy Coleslaw', 'Cabbage, carrot, celery seed dressing', 4.5, 'd7', 'Sides', { veg: 1 }), it('Fresh Lemonade', 'Squeezed to order, cane sugar', 4, 'd8', 'Drinks', { veg: 1 })],
    },
    {
      id: 'petit', name: 'Petit Café', cuisine: 'Café & bakery', img: 'cafe', tagline: 'Viennoiserie · coffee · brunch',
      headline: 'Butter, flour & good coffee — from 7 AM.', sub: 'Laminated croissants baked hourly, specialty espresso and an all-day brunch menu in the West Village.',
      fd: "'DM Serif Display', Georgia, serif", fdw: 400, fb: "'Nunito', system-ui, sans-serif",
      c: { bg: '#FDF6F1', surface: '#FFFFFF', soft: '#FBE9EC', ink: '#3B2A23', ink2: '#5F4C44', muted: '#8C7A71', line: '#F0E1D8', pri: '#6B3F2A', priInk: '#FFFFFF', acc: '#F4B6C2', accInk: '#3B2A23', dark: '#2A1B15' },
      r: 24, btn: 'pill', up: false, hero: 'split', card: 'photo', nav: 'light', cat: 'round', tab: 'light',
      promo: { t: 'Free pastry with any coffee before 9 AM', code: 'EARLYBIRD', min: 'Weekdays' },
      addr: '41 Perry St, New York', phone: '(212) 555-0134', hours: '7:00 AM – 6:00 PM', rating: 4.9, reviews: 1410,
      cats: [['Pastries', 'd1'], ['Coffee', 'd2'], ['Brunch', 'd3'], ['Pancakes', 'd4'], ['Sweets', 'd6'], ['Cakes', 'd7']],
      menu: [it('Butter Croissant', '27 layers, French AOP butter, baked hourly', 4.25, 'd1', 'Pastries', { veg: 1, tag: 'Signature' }), it('Cappuccino', 'Double ristretto, silky micro-foam', 4.75, 'd2', 'Coffee', { veg: 1 }), it('Avocado Toast', 'Sourdough, smashed avocado, chili, poached egg', 12, 'd3', 'Brunch', { veg: 1 }), it('Buttermilk Pancakes', 'Berries, maple, whipped mascarpone', 13, 'd4', 'Pancakes', { veg: 1, tag: 'Brunch fave' }), it('Cinnamon Roll', 'Brown-butter glaze, toasted pecans', 5.5, 'd5', 'Pastries', { veg: 1 }), it('French Macarons (6)', 'Pistachio, raspberry, salted caramel', 12, 'd6', 'Sweets', { veg: 1 }), it('NY Cheesecake', 'Graham crust, vanilla bean, berry coulis', 7.5, 'd7', 'Cakes', { veg: 1 }), it('Oat Flat White', 'House blend, Oatly barista', 5.25, 'd8', 'Coffee', { veg: 1 })],
    },
    {
      id: 'verde', name: 'Verde Bowls', cuisine: 'Healthy & plant-forward', img: 'healthy', tagline: 'Bowls · salads · juice',
      headline: 'Real food that keeps up with your day.', sub: 'Seasonal bowls, cold-pressed juice and protein-packed salads. Macros on every item.',
      fd: "'Outfit', system-ui, sans-serif", fdw: 750, fb: "'Outfit', system-ui, sans-serif",
      c: { bg: '#F3F7EF', surface: '#FFFFFF', soft: '#E3F0DC', ink: '#13261B', ink2: '#3D5246', muted: '#62786A', line: '#DAE7D4', pri: '#1F7A4D', priInk: '#FFFFFF', acc: '#C6E86B', accInk: '#13261B', dark: '#0E1D14' },
      r: 22, btn: 'pill', up: false, hero: 'split', card: 'photo', nav: 'light', cat: 'pill', tab: 'light',
      promo: { t: 'Build-your-bowl Mondays — free topping', code: 'GREENMON', min: 'Mondays' },
      addr: '300 Park Ave S, New York', phone: '(212) 555-0199', hours: '8:00 AM – 9:00 PM', rating: 4.7, reviews: 2580,
      cats: [['Bowls', 'd1'], ['Açaí', 'd2'], ['Salads', 'd3'], ['Poke', 'd5'], ['Wraps', 'd8'], ['Juices', 'd7']],
      menu: [it('Rainbow Buddha Bowl', 'Quinoa, roasted veg, chickpeas, tahini · 32g protein', 14.5, 'd1', 'Bowls', { veg: 1, tag: 'Top pick' }), it('Açaí Bowl', 'Organic açaí, granola, banana, berries', 11, 'd2', 'Açaí', { veg: 1 }), it('Green Goddess Salad', 'Kale, cucumber, edamame, herb dressing', 12.5, 'd3', 'Salads', { veg: 1 }), it('Berry Blast Smoothie', 'Mixed berries, banana, oat milk, chia', 8, 'd4', 'Juices', { veg: 1 }), it('Salmon Poke', 'Sushi rice, salmon, mango, seaweed salad', 16, 'd5', 'Poke'), it('Quinoa Crunch', 'Tri-colour quinoa, almonds, citrus vinaigrette', 13, 'd6', 'Salads', { veg: 1 }), it('Cold-pressed Greens', 'Celery, cucumber, apple, ginger, lemon', 7.5, 'd7', 'Juices', { veg: 1 }), it('Chicken Avocado Wrap', 'Grilled chicken, avocado, greens, chipotle', 11.5, 'd8', 'Wraps')],
    },
    {
      id: 'taqueria', name: 'La Taquería', cuisine: 'Mexican street food', img: 'mexican', tagline: 'Tacos · mezcal · fiesta',
      headline: 'Hand-pressed tortillas. Trompo-roasted al pastor.', sub: 'Mexico City street food with heirloom-corn masa nixtamalised in-house every morning.',
      fd: "'Lilita One', Impact, sans-serif", fdw: 400, fb: "'Rubik', system-ui, sans-serif",
      c: { bg: '#FFF7EC', surface: '#FFFFFF', soft: '#FFE6EC', ink: '#1E1B2E', ink2: '#47425A', muted: '#6B6577', line: '#F3E1CA', pri: '#E4335B', priInk: '#FFFFFF', acc: '#12A39A', accInk: '#FFFFFF', dark: '#1E1B2E' },
      r: 16, btn: 'pill', up: true, hero: 'banner', card: 'photo', nav: 'light', cat: 'pill', tab: 'brand',
      promo: { t: 'Taco Tuesday — 3 tacos for $9', code: 'TACOTUES', min: 'Tuesdays' },
      addr: '75 Ave A, New York', phone: '(212) 555-0111', hours: '11:00 AM – 1:00 AM', rating: 4.8, reviews: 3940,
      cats: [['Tacos', 'd1'], ['Burritos', 'd2'], ['Nachos', 'd3'], ['Quesadillas', 'd4'], ['Sides', 'd7'], ['Drinks', 'd8']],
      menu: [it('Tacos al Pastor (3)', 'Trompo pork, pineapple, onion, cilantro', 12, 'd1', 'Tacos', { spice: 1, tag: '#1 seller' }), it('Carne Asada Burrito', 'Grilled steak, rice, beans, pico, crema', 14, 'd2', 'Burritos'), it('Loaded Nachos', 'Queso, black beans, jalapeño, guac', 13, 'd3', 'Nachos', { veg: 1, spice: 1 }), it('Chicken Quesadilla', 'Oaxaca cheese, chipotle chicken, salsa roja', 12.5, 'd4', 'Quesadillas'), it('Guacamole & Chips', 'Smashed to order, warm totopos', 9, 'd5', 'Sides', { veg: 1 }), it('Churros', 'Cinnamon sugar, Abuelita chocolate', 7, 'd6', 'Sides', { veg: 1 }), it('Elote', 'Grilled corn, chipotle mayo, cotija, lime', 6, 'd7', 'Sides', { veg: 1, spice: 1 }), it('Agua Fresca', 'Watermelon-mint or horchata', 4.5, 'd8', 'Drinks', { veg: 1 })],
    },
    {
      id: 'noir', name: 'Maison Noir', cuisine: 'Fine dining', img: 'fine', tagline: 'Tasting menu · Michelin-guide',
      headline: 'An evening in nine courses.', sub: 'Seasonal French tasting menu by Chef Élodie Marchand, with a 1,200-label cellar. Reservations recommended.',
      fd: "'Cormorant', Georgia, serif", fdw: 500, fb: "'Montserrat', system-ui, sans-serif",
      c: { bg: '#0B0B0B', surface: '#141414', soft: '#1C1B19', ink: '#EDE6D8', ink2: '#C9C1B2', muted: '#8F887B', line: '#2A2824', pri: '#C9A35B', priInk: '#0B0B0B', acc: '#EDE6D8', accInk: '#0B0B0B', dark: '#000000' },
      r: 0, btn: 'square', up: true, dark: 1, hero: 'framed', card: 'minimal', nav: 'glass', cat: 'tile', tab: 'dark',
      promo: { t: 'Winter truffle menu — limited seats', code: 'TRUFFE', min: 'Dec–Feb' },
      addr: '9 Gramercy Park S, New York', phone: '(212) 555-0101', hours: '6:00 PM – 11:00 PM', rating: 4.9, reviews: 640,
      cats: [['Amuse', 'd8'], ['Raw bar', 'd6'], ['Sea', 'd2'], ['Land', 'd1'], ['Dessert', 'd5'], ['Cellar', 'd7']],
      menu: [it('Dry-aged Wagyu', 'A5 striploin, bone-marrow jus, pommes soufflées', 68, 'd1', 'Land', { tag: 'Signature' }), it('Hokkaido Scallops', 'Brown butter, cauliflower, caviar', 34, 'd2', 'Sea'), it('Butter-poached Lobster', 'Sauce américaine, fennel, tarragon', 58, 'd3', 'Sea'), it("Duck à l'Orange", 'Aged duck breast, blood orange, endive', 46, 'd4', 'Land'), it('Chocolate Sphere', 'Grand Cru chocolate, hazelnut, warm caramel', 22, 'd5', 'Dessert', { veg: 1 }), it('Gillardeau Oysters (6)', 'Mignonette, lemon, rye bread', 36, 'd6', 'Raw bar'), it('Sommelier Pairing', 'Five glasses chosen for the menu', 85, 'd7', 'Cellar', { veg: 1 }), it('Velouté of Cèpes', 'Wild mushroom, chestnut, truffle oil', 18, 'd8', 'Amuse', { veg: 1 })],
    },
    {
      id: 'dragon', name: 'Golden Dragon', cuisine: 'Cantonese & dim sum', img: 'chinese', tagline: 'Dim sum · wok · roast duck',
      headline: 'Dim sum all day. Wok hei all night.', sub: 'Cantonese classics, hand-pleated dumplings and whole roast Peking duck carved at your table.',
      fd: "'Marcellus', Georgia, serif", fdw: 400, fb: "'Noto Sans', system-ui, sans-serif",
      c: { bg: '#FFF8F0', surface: '#FFFFFF', soft: '#FBE6DF', ink: '#2A0F0C', ink2: '#5A3A33', muted: '#7A5F57', line: '#F1DCCF', pri: '#B3121B', priInk: '#FFFFFF', acc: '#D4A017', accInk: '#2A0F0C', dark: '#1A0705' },
      r: 12, btn: 'pill', up: false, hero: 'photo-dark', card: 'row', nav: 'brand', cat: 'round', tab: 'brand',
      promo: { t: 'Lunar New Year banquet for 6', code: 'GONGXI', min: 'Pre-order' },
      addr: '28 Mott St, New York', phone: '(212) 555-0168', hours: '10:30 AM – 10:30 PM', rating: 4.7, reviews: 2770,
      cats: [['Dim sum', 'd7'], ['Dumplings', 'd1'], ['Wok', 'd2'], ['Rice', 'd3'], ['Noodles', 'd5'], ['Duck', 'd4'], ['Tea', 'd8']],
      menu: [it('Har Gow & Siu Mai', 'Crystal shrimp & pork-shiitake dumplings', 11, 'd1', 'Dumplings', { tag: 'Dim sum' }), it('Kung Pao Chicken', 'Sichuan pepper, dried chili, peanuts', 16, 'd2', 'Wok', { spice: 2 }), it('Yangzhou Fried Rice', 'Char siu, shrimp, egg, scallion', 13, 'd3', 'Rice'), it('Peking Duck (half)', 'Crisp skin, pancakes, hoisin, cucumber', 38, 'd4', 'Duck', { tag: "House special" }), it('Chow Mein', 'Hand-pulled noodles, bok choy, wok hei', 14, 'd5', 'Noodles'), it('Spring Rolls (4)', 'Vegetable & glass noodle, sweet chili', 8, 'd6', 'Dim sum', { veg: 1 }), it('Dim Sum Basket', "Chef's selection of 12 pieces", 15, 'd7', 'Dim sum'), it('Brown Sugar Boba', 'Tiger milk tea, tapioca pearls', 6.5, 'd8', 'Tea', { veg: 1 })],
    },
    {
      id: 'stack', name: 'Stack Burger Co.', cuisine: 'Burgers & shakes', img: 'burger', tagline: 'Smash burgers since 2014',
      headline: 'Smashed thin. Stacked high. Built fast.', sub: 'Dry-aged beef smashed on a 500° griddle, crinkle-cut fries and thick shakes. Ready in 8 minutes.',
      fd: "'Archivo Black', Impact, sans-serif", fdw: 400, fb: "'Archivo', system-ui, sans-serif",
      c: { bg: '#FFFBEF', surface: '#FFFFFF', soft: '#FFF0C2', ink: '#111111', ink2: '#3A3A3A', muted: '#6A6A6A', line: '#F0E5BF', pri: '#FFC72C', priInk: '#111111', acc: '#111111', accInk: '#FFC72C', dark: '#111111' },
      r: 14, btn: 'pill', up: true, hero: 'banner', card: 'photo', nav: 'light', cat: 'tile', tab: 'dark',
      promo: { t: 'Double Stack combo — $12.99', code: 'STACKUP', min: 'All day' },
      addr: '650 8th Ave, New York', phone: '(212) 555-0177', hours: '10:30 AM – 2:00 AM', rating: 4.6, reviews: 5210,
      cats: [['Burgers', 'd1'], ['Chicken', 'd2'], ['Hot dogs', 'd6'], ['Wings', 'd7'], ['Sides', 'd3'], ['Shakes', 'd4']],
      menu: [it('The Stack Classic', 'Double smash, American cheese, pickles, Stack sauce', 11.5, 'd1', 'Burgers', { tag: 'Legend' }), it('Nashville Hot Chicken', 'Crispy thigh, cayenne oil, slaw, pickles', 12, 'd2', 'Chicken', { spice: 3 }), it('Sea-salt Fries', 'Crinkle-cut, double-fried', 4.5, 'd3', 'Sides', { veg: 1 }), it('Vanilla Bean Shake', 'Hand-spun, Madagascar vanilla', 6, 'd4', 'Shakes', { veg: 1 }), it('Beer-battered Rings', 'Sweet onion, chipotle dip', 5, 'd5', 'Sides', { veg: 1 }), it('Chili Cheese Dog', 'All-beef frank, Texas chili, cheddar', 8, 'd6', 'Hot dogs'), it('Buffalo Wings (10)', 'Classic buffalo, blue cheese, celery', 13, 'd7', 'Wings', { spice: 2 }), it('Smash Veggie', 'Plant patty, smoked cheddar, crispy onions', 11, 'd8', 'Burgers', { veg: 1 })],
    },
    /* ---------- 20 additional themes: same pages & features, new design ---------- */
    {
      id: 'siam', name: 'Siam Street', cuisine: 'Thai street food', img: 'thai', tagline: 'Bangkok street kitchen',
      headline: 'Wok-fired, fish-sauce bold, chili hot.', sub: 'Recipes from the night markets of Bangkok and Chiang Mai, cooked over roaring woks.',
      fd: "'Righteous', Impact, sans-serif", fdw: 400, fb: "'Nunito', system-ui, sans-serif",
      c: { bg: '#FFF9EC', surface: '#FFFFFF', soft: '#FFF0C9', ink: '#1F2A1A', ink2: '#4A5240', muted: '#7B8170', line: '#F1E3B8', pri: '#0F7B45', priInk: '#FFFFFF', acc: '#F2A20C', accInk: '#1F2A1A', dark: '#12321F' },
      r: 18, btn: 'pill', up: true, promo: { t: 'Free mango sticky rice over $40', code: 'SAWASDEE', min: 'All week' },
      addr: '140 W 46th St, New York', phone: '(212) 555-0190', hours: '11:30 AM – 11:00 PM', rating: 4.7, reviews: 2210,
      cats: [['Street eats', 'd7'], ['Noodles', 'd1'], ['Curries', 'd2'], ['Soups', 'd3'], ['Salads', 'd4'], ['Sweets', 'd5'], ['Drinks', 'd8']],
      menu: [it('Pad Thai Goong', 'Rice noodles, prawns, tamarind, peanuts, lime', 16, 'd1', 'Noodles', { tag: '#1 pick', spice: 1 }), it('Green Curry Chicken', 'Coconut, Thai basil, bamboo shoots, jasmine rice', 17, 'd2', 'Curries', { spice: 3 }), it('Tom Yum Goong', 'Hot & sour prawn soup, lemongrass, galangal', 13, 'd3', 'Soups', { spice: 3 }), it('Som Tam', 'Green papaya, chili, lime, peanuts, dried shrimp', 11, 'd4', 'Salads', { spice: 2 }), it('Mango Sticky Rice', 'Sweet coconut sticky rice, ripe mango', 9, 'd5', 'Sweets', { veg: 1 }), it('Chicken Satay', 'Turmeric-grilled skewers, peanut sauce', 12, 'd6', 'Street eats'), it('Crispy Spring Rolls', 'Glass noodles, cabbage, sweet chili dip', 8, 'd7', 'Street eats', { veg: 1 }), it('Thai Iced Tea', 'Strong cha yen, condensed milk', 5, 'd8', 'Drinks', { veg: 1 })],
    },
    {
      id: 'seoul', name: 'Seoul Grill', cuisine: 'Korean BBQ', img: 'korean', tagline: 'Tabletop grill · soju bar',
      headline: 'Grill it yourself. Share everything.', sub: 'Charcoal tabletop grills, 12 banchan refilled all night and the best fried chicken in K-town.',
      fd: "'Space Grotesk', system-ui, sans-serif", fdw: 700, fb: "'Rubik', system-ui, sans-serif",
      c: { bg: '#121014', surface: '#1C181F', soft: '#262029', ink: '#F5EEF3', ink2: '#D4C8D0', muted: '#9A8D96', line: '#332A36', pri: '#FF3D7F', priInk: '#FFFFFF', acc: '#21D4C2', accInk: '#121014', dark: '#070608' },
      r: 16, btn: 'pill', up: true, dark: 1, promo: { t: 'Grill set for 4 + free soju', code: 'GEONBAE', min: 'Sun–Thu' },
      addr: '32 W 32nd St, New York', phone: '(212) 555-0132', hours: '12:00 PM – 2:00 AM', rating: 4.8, reviews: 4110,
      cats: [['BBQ', 'd4'], ['Rice', 'd1'], ['Chicken', 'd2'], ['Banchan', 'd3'], ['Street food', 'd5'], ['Soju', 'd8']],
      menu: [it('Bibimbap', 'Stone pot rice, vegetables, gochujang, egg', 16, 'd1', 'Rice', { tag: 'Classic' }), it('Korean Fried Chicken', 'Double-fried, soy-garlic or yangnyeom', 22, 'd2', 'Chicken', { spice: 2, tag: 'Best seller' }), it('House Kimchi', 'Napa cabbage, fermented 21 days', 6, 'd3', 'Banchan', { veg: 1, spice: 2 }), it('Bulgogi Grill Set', 'Marinated ribeye for 2, lettuce wraps, sauces', 48, 'd4', 'BBQ'), it('Tteokbokki', 'Rice cakes, fish cake, sweet chili sauce', 14, 'd5', 'Street food', { spice: 3 }), it('Haemul Pajeon', 'Seafood & scallion pancake', 18, 'd6', 'Street food'), it('Japchae', 'Sweet potato noodles, beef, vegetables', 17, 'd7', 'Rice'), it('Soju Flight', 'Original, peach and grapefruit', 24, 'd8', 'Soju', { veg: 1 })],
    },
    {
      id: 'aegean', name: 'Aegean Table', cuisine: 'Greek taverna', img: 'greek', tagline: 'Island taverna · mezze',
      headline: 'Sunshine, olive oil and the sea.', sub: 'A whitewashed taverna serving island mezze, charcoal grills and whole fish, just like Santorini.',
      fd: "'Prata', Georgia, serif", fdw: 400, fb: "'Josefin Sans', system-ui, sans-serif",
      c: { bg: '#F7FAFD', surface: '#FFFFFF', soft: '#E4EEF8', ink: '#10233F', ink2: '#3B4F6B', muted: '#6C7F99', line: '#D7E3F1', pri: '#1D4E9E', priInk: '#FFFFFF', acc: '#F2B544', accInk: '#10233F', dark: '#0B1F3F' },
      r: 20, btn: 'pill', up: false, promo: { t: 'Mezze for two — $39', code: 'YAMAS', min: 'Weeknights' },
      addr: '58 Ditmars Blvd, Astoria', phone: '(718) 555-0157', hours: '12:00 PM – 11:00 PM', rating: 4.8, reviews: 1990,
      cats: [['Mezze', 'd4'], ['Salads', 'd1'], ['Grill', 'd2'], ['Oven', 'd3'], ['Sea', 'd8'], ['Sweets', 'd7']],
      menu: [it('Horiatiki Salad', 'Tomato, cucumber, olives, barrel feta', 14, 'd1', 'Salads', { veg: 1, tag: 'Classic' }), it('Pork Souvlaki', 'Charcoal skewers, pita, tzatziki, fries', 19, 'd2', 'Grill'), it('Moussaka', 'Eggplant, spiced lamb, béchamel', 22, 'd3', 'Oven', { tag: 'Yiayia’s recipe' }), it('Tzatziki', 'Strained yogurt, cucumber, dill, garlic', 9, 'd4', 'Mezze', { veg: 1 }), it('Chicken Gyros', 'Shaved chicken, onion, tomato, pita', 16, 'd5', 'Grill'), it('Spanakopita', 'Spinach & feta in crisp phyllo', 12, 'd6', 'Mezze', { veg: 1 }), it('Baklava', 'Walnuts, honey syrup, cinnamon', 9, 'd7', 'Sweets', { veg: 1 }), it('Grilled Octopus', 'Charred, lemon, oregano, capers', 26, 'd8', 'Sea')],
    },
    {
      id: 'primecut', name: 'Prime Cut', cuisine: 'Steakhouse', img: 'steak', tagline: 'Dry-aged · since 1962',
      headline: 'Aged 45 days. Seared at 1,600°.', sub: 'USDA Prime beef, dry-aged in our Himalayan salt room, served with classic sides and a 900-bottle cellar.',
      fd: "'Libre Baskerville', Georgia, serif", fdw: 700, fb: "'Lato', system-ui, sans-serif",
      c: { bg: '#17110D', surface: '#221A14', soft: '#2C221B', ink: '#F3E9DC', ink2: '#D6C7B3', muted: '#A1907B', line: '#3B2E24', pri: '#B8452A', priInk: '#FFFFFF', acc: '#D9A441', accInk: '#17110D', dark: '#0C0806' },
      r: 6, btn: 'square', up: true, dark: 1, promo: { t: 'Tomahawk Tuesday — 20% off', code: 'PRIME20', min: 'Tuesdays' },
      addr: '210 E 46th St, New York', phone: '(212) 555-0162', hours: '5:00 PM – 11:00 PM', rating: 4.9, reviews: 1730,
      cats: [['Steaks', 'd1'], ['Big cuts', 'd2'], ['Sides', 'd4'], ['Salads', 'd7'], ['Cellar', 'd6'], ['Dessert', 'd8']],
      menu: [it('Bone-in Ribeye 22 oz', 'Dry-aged 45 days, maître d’ butter', 72, 'd1', 'Steaks', { tag: 'Signature' }), it('Tomahawk 40 oz', 'For two, carved tableside', 148, 'd2', 'Big cuts'), it('Filet Mignon 8 oz', 'Center cut, béarnaise', 64, 'd3', 'Steaks'), it('Whipped Potatoes', 'Yukon gold, cultured butter, chives', 14, 'd4', 'Sides', { veg: 1 }), it('Creamed Spinach', 'Gruyère, nutmeg, garlic crumb', 14, 'd5', 'Sides', { veg: 1 }), it('Cabernet, Napa 2018', 'Glass · bold, dark fruit', 24, 'd6', 'Cellar', { veg: 1 }), it('Classic Caesar', 'Romaine hearts, anchovy, parmesan', 18, 'd7', 'Salads'), it('Chocolate Layer Cake', 'Six layers, ganache, sea salt', 16, 'd8', 'Dessert', { veg: 1 })],
    },
    {
      id: 'harbor', name: 'Harbor & Catch', cuisine: 'Seafood & oyster bar', img: 'seafood', tagline: 'Oyster bar · day-boat fish',
      headline: 'Off the boat this morning. On your plate tonight.', sub: 'Day-boat fish, 14 oyster varieties and a raw bar shucked to order on Pier 17.',
      fd: "'Abril Fatface', Georgia, serif", fdw: 400, fb: "'Josefin Sans', system-ui, sans-serif",
      c: { bg: '#F4F8FA', surface: '#FFFFFF', soft: '#E2EEF3', ink: '#0E2A3B', ink2: '#3A5566', muted: '#6B8594', line: '#D5E4EC', pri: '#0E4C6E', priInk: '#FFFFFF', acc: '#F26B5B', accInk: '#FFFFFF', dark: '#08263A' },
      r: 14, btn: 'pill', up: false, promo: { t: 'Buck-a-shuck oysters 4–6 PM', code: 'SHUCK', min: 'Daily' },
      addr: 'Pier 17, 89 South St, New York', phone: '(212) 555-0117', hours: '11:30 AM – 10:30 PM', rating: 4.8, reviews: 2480,
      cats: [['Raw bar', 'd1'], ['Platters', 'd8'], ['Mains', 'd2'], ['Classics', 'd4'], ['Soups', 'd6'], ['Cellar', 'd8']],
      menu: [it('Oysters (6)', 'East & West coast, mignonette, lemon', 21, 'd1', 'Raw bar', { tag: 'Shucked to order' }), it('Grilled Salmon', 'Wild king salmon, herb salsa verde', 32, 'd2', 'Mains'), it('Lobster Roll', 'Maine lobster, butter, toasted bun', 34, 'd3', 'Classics', { tag: 'Best seller' }), it('Fish & Chips', 'Beer-battered cod, malt vinegar, tartare', 24, 'd4', 'Classics'), it('Shrimp Cocktail', 'Jumbo prawns, horseradish cocktail sauce', 19, 'd5', 'Raw bar'), it('New England Chowder', 'Clams, potato, smoked bacon, cream', 12, 'd6', 'Soups'), it('Snow Crab Legs', '1.5 lb, drawn butter, lemon', 58, 'd7', 'Platters'), it('Sancerre', 'Glass · crisp, citrus, mineral', 16, 'd8', 'Cellar', { veg: 1 })],
    },
    {
      id: 'cedar', name: 'Cedar & Olive', cuisine: 'Lebanese mezze', img: 'lebanese', tagline: 'Mezze · charcoal grill',
      headline: 'A table full of mezze is a table full of friends.', sub: 'Generous Lebanese mezze, charcoal-grilled meats and fresh-baked pita from our wood oven.',
      fd: "'Prata', Georgia, serif", fdw: 400, fb: "'Nunito', system-ui, sans-serif",
      c: { bg: '#FAF6EE', surface: '#FFFFFF', soft: '#EFE8D6', ink: '#2A2A1E', ink2: '#545243', muted: '#827F6C', line: '#E5DCC4', pri: '#3F6B3A', priInk: '#FFFFFF', acc: '#C86B3C', accInk: '#FFFFFF', dark: '#1F2A1B' },
      r: 14, btn: 'pill', up: false, promo: { t: 'Family feast for 4 — $79', code: 'SAHTEIN', min: 'Weekends' },
      addr: '410 Atlantic Ave, Brooklyn', phone: '(718) 555-0174', hours: '12:00 PM – 10:30 PM', rating: 4.8, reviews: 1680,
      cats: [['Cold mezze', 'd1'], ['Hot mezze', 'd2'], ['Grill', 'd3'], ['Salads', 'd4'], ['Sweets', 'd7'], ['Tea', 'd8']],
      menu: [it('Hummus Beiruti', 'Chickpea, tahini, cumin, olive oil', 10, 'd1', 'Cold mezze', { veg: 1, tag: 'Must try' }), it('Falafel Plate', 'Herb falafel, tahini, pickles', 13, 'd2', 'Hot mezze', { veg: 1 }), it('Chicken Shawarma', 'Garlic toum, pickles, saj bread', 18, 'd3', 'Grill'), it('Tabbouleh', 'Parsley, bulgur, tomato, lemon', 11, 'd4', 'Salads', { veg: 1 }), it('Fattoush', 'Crisp pita, sumac, pomegranate', 12, 'd5', 'Salads', { veg: 1 }), it('Kibbeh (4)', 'Spiced lamb & bulgur croquettes', 14, 'd6', 'Hot mezze'), it('Baba Ganoush', 'Smoked eggplant, tahini, pomegranate', 10, 'd7', 'Cold mezze', { veg: 1 }), it('Fresh Mint Tea', 'Moroccan mint, honey', 5, 'd8', 'Tea', { veg: 1 })],
    },
    {
      id: 'sunny', name: 'Sunny Side Diner', cuisine: 'All-day American diner', img: 'diner', tagline: 'Breakfast all day · since 1958',
      headline: 'Bottomless coffee & breakfast all day long.', sub: 'Red booths, a chrome counter, fluffy pancakes and milkshakes thick enough to stand a spoon in.',
      fd: "'Righteous', Impact, sans-serif", fdw: 400, fb: "'Rubik', system-ui, sans-serif",
      c: { bg: '#FFFDF6', surface: '#FFFFFF', soft: '#FFE9E7', ink: '#1D1B2A', ink2: '#47445A', muted: '#77748A', line: '#F2E2DE', pri: '#E2302F', priInk: '#FFFFFF', acc: '#14A5A0', accInk: '#FFFFFF', dark: '#1D1B2A' },
      r: 18, btn: 'pill', up: true, promo: { t: 'Early bird stack — $8.99', code: 'SUNNYUP', min: 'Before 9 AM' },
      addr: '901 Broadway, Brooklyn', phone: '(718) 555-0158', hours: 'Open 24 hours', rating: 4.6, reviews: 3870,
      cats: [['Breakfast', 'd1'], ['Benedicts', 'd2'], ['Sandwiches', 'd3'], ['Shakes', 'd4'], ['Waffles', 'd5'], ['Pie', 'd7']],
      menu: [it('Buttermilk Stack & Bacon', 'Three pancakes, maple, crispy bacon', 13, 'd1', 'Breakfast', { tag: 'Famous' }), it('Eggs Benedict', 'Ham, poached eggs, hollandaise, muffin', 15, 'd2', 'Benedicts'), it('Triple Club', 'Turkey, bacon, lettuce, tomato, fries', 14, 'd3', 'Sandwiches'), it('Chocolate Malt Shake', 'Hand-spun, whipped cream, cherry', 8, 'd4', 'Shakes', { veg: 1 }), it('Belgian Waffle', 'Strawberries, whipped butter', 12, 'd5', 'Waffles', { veg: 1 }), it('Brioche French Toast', 'Cinnamon, berries, powdered sugar', 13, 'd6', 'Breakfast', { veg: 1 }), it('Apple Pie à la Mode', 'Warm slice, vanilla ice cream', 8, 'd7', 'Pie', { veg: 1 }), it('Bottomless Coffee', 'Diner blend, free refills', 3, 'd8', 'Shakes', { veg: 1 })],
    },
    {
      id: 'scoop', name: 'Scoop & Sprinkle', cuisine: 'Ice cream & desserts', img: 'dessert', tagline: 'Small-batch ice cream',
      headline: 'Churned daily. Topped generously.', sub: 'Small-batch ice cream, waffle cones pressed to order and sundaes piled high with homemade toppings.',
      fd: "'Fredoka', system-ui, sans-serif", fdw: 700, fb: "'Nunito', system-ui, sans-serif",
      c: { bg: '#FFF7FB', surface: '#FFFFFF', soft: '#FFE6F1', ink: '#3A1F35', ink2: '#634A5E', muted: '#957C90', line: '#F6DCE9', pri: '#E8559A', priInk: '#FFFFFF', acc: '#7C5CFF', accInk: '#FFFFFF', dark: '#3A1F35' },
      r: 26, btn: 'pill', up: false, promo: { t: 'Second scoop free on Fridays', code: 'SCOOPFRI', min: 'Fridays' },
      addr: '27 Smith St, Brooklyn', phone: '(718) 555-0129', hours: '12:00 PM – 11:00 PM', rating: 4.9, reviews: 2950,
      cats: [['Cones', 'd1'], ['Sundaes', 'd2'], ['Gelato', 'd3'], ['Donuts', 'd4'], ['Cupcakes', 'd5'], ['Shakes', 'd7']],
      menu: [it('Double Scoop Cone', 'Any two flavours, house waffle cone', 7, 'd1', 'Cones', { veg: 1, tag: 'Fan fave' }), it('Hot Fudge Sundae', 'Vanilla, fudge, nuts, cherry on top', 11, 'd2', 'Sundaes', { veg: 1 }), it('Pistachio Gelato', 'Sicilian pistachio, slow-churned', 8, 'd3', 'Gelato', { veg: 1 }), it('Glazed Donut Box', 'Six assorted, glazed daily', 14, 'd4', 'Donuts', { veg: 1 }), it('Rainbow Cupcake', 'Vanilla sponge, sprinkle buttercream', 5, 'd5', 'Cupcakes', { veg: 1 }), it('Fudge Brownie', 'Dark chocolate, sea salt', 5, 'd6', 'Cupcakes', { veg: 1 }), it('Strawberry Shake', 'Real berries, whipped cream', 8, 'd7', 'Shakes', { veg: 1 }), it('Waffle Bowl Trio', 'Three mini scoops in a waffle bowl', 10, 'd8', 'Cones', { veg: 1 })],
    },
    {
      id: 'pho', name: 'Pho Saigon', cuisine: 'Vietnamese kitchen', img: 'vietnamese', tagline: '12-hour broth · banh mi',
      headline: 'Twelve hours of broth in every bowl.', sub: 'Saigon-style pho simmered overnight with charred onion and star anise, crunchy banh mi and fresh herbs.',
      fd: "'Space Grotesk', system-ui, sans-serif", fdw: 700, fb: "'Outfit', system-ui, sans-serif",
      c: { bg: '#F6FAF3', surface: '#FFFFFF', soft: '#E5F1DE', ink: '#1A2618', ink2: '#45543F', muted: '#74826D', line: '#D9E7D1', pri: '#C8322B', priInk: '#FFFFFF', acc: '#2F7D32', accInk: '#FFFFFF', dark: '#1A2618' },
      r: 16, btn: 'pill', up: false, promo: { t: 'Pho + iced coffee lunch combo $17', code: 'PHOLUNCH', min: '11–3 PM' },
      addr: '88 Baxter St, New York', phone: '(212) 555-0188', hours: '10:30 AM – 10:00 PM', rating: 4.7, reviews: 3320,
      cats: [['Pho', 'd1'], ['Banh mi', 'd2'], ['Rolls', 'd3'], ['Noodles', 'd4'], ['Coffee', 'd5'], ['Bowls', 'd7']],
      menu: [it('Pho Tai', 'Rare beef, brisket, rice noodles, 12-hour broth', 16, 'd1', 'Pho', { tag: 'Signature' }), it('Banh Mi Thit', 'Grilled pork, pâté, pickles, cilantro', 12, 'd2', 'Banh mi'), it('Crispy Spring Rolls', 'Pork & shrimp cha gio, nuoc cham', 9, 'd3', 'Rolls'), it('Bun Cha Hanoi', 'Grilled pork patties, vermicelli, herbs', 17, 'd4', 'Noodles'), it('Ca Phe Sua Da', 'Phin-dripped coffee, condensed milk', 6, 'd5', 'Coffee', { veg: 1 }), it('Fresh Summer Rolls', 'Shrimp, herbs, peanut hoisin', 9, 'd6', 'Rolls'), it('Vermicelli Bowl', 'Lemongrass chicken, herbs, peanuts', 16, 'd7', 'Bowls'), it('Lemongrass Chicken', 'Caramelised, broken rice, egg', 17, 'd8', 'Bowls', { spice: 1 })],
    },
    {
      id: 'tapas', name: 'Casa Tapas', cuisine: 'Spanish tapas bar', img: 'tapas', tagline: 'Tapas · paella · sangria',
      headline: 'Small plates, long nights.', sub: 'Barcelona-style tapas, saffron paella cooked to order and jugs of sangria under the tiles.',
      fd: "'Abril Fatface', Georgia, serif", fdw: 400, fb: "'Lato', system-ui, sans-serif",
      c: { bg: '#FFF6EC', surface: '#FFFFFF', soft: '#FBE3CF', ink: '#2E1A12', ink2: '#5A4033', muted: '#8C7264', line: '#F0D9C5', pri: '#B83A1E', priInk: '#FFFFFF', acc: '#F4B400', accInk: '#2E1A12', dark: '#2E1A12' },
      r: 12, btn: 'pill', up: false, promo: { t: 'Any 3 tapas for $24', code: 'OLE', min: 'Daily 4–7 PM' },
      addr: '96 Greenwich Ave, New York', phone: '(212) 555-0196', hours: '4:00 PM – 1:00 AM', rating: 4.7, reviews: 2140,
      cats: [['Tapas', 'd2'], ['Paella', 'd1'], ['Jamón', 'd3'], ['Seafood', 'd4'], ['Sweets', 'd6'], ['Sangria', 'd7']],
      menu: [it('Paella Valenciana', 'Saffron rice, chicken, rabbit, beans (for 2)', 42, 'd1', 'Paella', { tag: 'Cooked to order' }), it('Patatas Bravas', 'Crisp potatoes, bravas sauce, aioli', 9, 'd2', 'Tapas', { veg: 1, spice: 1 }), it('Jamón Ibérico', 'Hand-carved 36-month bellota', 28, 'd3', 'Jamón'), it('Gambas al Ajillo', 'Garlic prawns, chili, olive oil', 15, 'd4', 'Seafood', { spice: 1 }), it('Croquetas de Jamón', 'Creamy béchamel, crisp crumb (6)', 11, 'd5', 'Tapas'), it('Churros con Chocolate', 'Cinnamon sugar, thick hot chocolate', 9, 'd6', 'Sweets', { veg: 1 }), it('Sangria Jug', 'Red wine, brandy, citrus, fruit', 34, 'd7', 'Sangria', { veg: 1 }), it('Pan con Tomate', 'Grilled bread, tomato, garlic, olive oil', 7, 'd8', 'Tapas', { veg: 1 })],
    },
    {
      id: 'forno', name: 'Forno Rosso', cuisine: 'Neapolitan pizzeria', img: 'pizza', tagline: 'Wood-fired since 1998',
      headline: '90 seconds in a 900° oven.', sub: '48-hour dough, San Marzano tomatoes and fior di latte, blistered in our wood-burning oven from Naples.',
      fd: "'Playfair Display', Georgia, serif", fdw: 800, fb: "'DM Sans', system-ui, sans-serif",
      c: { bg: '#FFF8F0', surface: '#FFFFFF', soft: '#FBE9DC', ink: '#231815', ink2: '#53433D', muted: '#8B7A72', line: '#F0DDCF', pri: '#C8102E', priInk: '#FFFFFF', acc: '#1F6F43', accInk: '#FFFFFF', dark: '#1E1412' },
      r: 14, btn: 'pill', up: false, promo: { t: 'Two pizzas + drinks for $39', code: 'DUEPIZZE', min: 'Mon–Thu' },
      addr: '88 Mulberry St, New York', phone: '(212) 555-0121', hours: '12:00 PM – 11:30 PM', rating: 4.8, reviews: 3320,
      cats: [['Pizza', 'd1'], ['Red pies', 'd2'], ['Antipasti', 'd3'], ['Calzone', 'd4'], ['Sides', 'd5'], ['Dolci', 'd6'], ['Salads', 'd7'], ['Drinks', 'd8']],
      menu: [it('Margherita', 'San Marzano, fior di latte, basil, olive oil', 16, 'd1', 'Pizza', { veg: 1, tag: 'Classic' }), it('Diavola', 'Spicy salami, chili oil, mozzarella', 19, 'd2', 'Red pies', { spice: 2, tag: 'Bestseller' }), it('Burrata Pugliese', 'Creamy burrata, heirloom tomato, basil', 15, 'd3', 'Antipasti', { veg: 1 }), it('Calzone Napoletano', 'Ricotta, salami, mozzarella, folded & baked', 18, 'd4', 'Calzone'), it('Garlic Focaccia', 'Rosemary, sea salt, garlic butter', 7, 'd5', 'Sides', { veg: 1 }), it('Sicilian Cannoli (2)', 'Sweet ricotta, pistachio, chocolate', 9, 'd6', 'Dolci', { veg: 1 }), it('Caesar Salad', 'Romaine, parmigiano, anchovy dressing', 12, 'd7', 'Salads'), it('Lemon Soda', 'Amalfi lemons, sparkling water', 5, 'd8', 'Drinks', { veg: 1 })],
    },
    {
      id: 'anatolia', name: 'Anatolia Grill', cuisine: 'Turkish kebab house', img: 'turkish', tagline: 'Charcoal ocakbaşı',
      headline: 'Over charcoal, the Istanbul way.', sub: 'Hand-minced Adana, slow-turned döner and pide straight from the stone oven — with Turkish tea on the house.',
      fd: "'Alfa Slab One', Georgia, serif", fdw: 400, fb: "'Work Sans', system-ui, sans-serif",
      c: { bg: '#FAF5EE', surface: '#FFFFFF', soft: '#F1E4D3', ink: '#2A1B14', ink2: '#5A463A', muted: '#8E7A6B', line: '#E8D7C2', pri: '#A4161A', priInk: '#FFFFFF', acc: '#D9A441', accInk: '#2A1B14', dark: '#25120E' },
      r: 10, btn: 'square', up: true, promo: { t: 'Free baklava with every mixed grill', code: 'AFIYET', min: 'All week' },
      addr: '1240 2nd Ave, New York', phone: '(212) 555-0124', hours: '11:00 AM – 12:00 AM', rating: 4.7, reviews: 2680,
      cats: [['Kebabs', 'd1'], ['Döner', 'd2'], ['Pide', 'd5'], ['Lahmacun', 'd3'], ['Meze', 'd4'], ['Soups', 'd8'], ['Sweets', 'd6'], ['Tea', 'd7']],
      menu: [it('Adana Kebab', 'Hand-minced lamb, chili, charcoal grilled, bulgur', 22, 'd1', 'Kebabs', { spice: 2, tag: 'Signature' }), it('Chicken Döner Plate', 'Slow-turned, rice, salad, garlic yogurt', 18, 'd2', 'Döner', { tag: 'Bestseller' }), it('Lahmacun (2)', 'Thin crust, spiced lamb, parsley, lemon', 12, 'd3', 'Lahmacun', { spice: 1 }), it('Meze Platter', 'Hummus, ezme, haydari, babaganoush, bread', 19, 'd4', 'Meze', { veg: 1 }), it('Kaşarlı Pide', 'Boat-shaped bread, kashar cheese, egg', 15, 'd5', 'Pide', { veg: 1 }), it('Pistachio Baklava', 'Thirty layers, Antep pistachio, syrup', 9, 'd6', 'Sweets', { veg: 1 }), it('Turkish Tea', 'Black Rize tea in a tulip glass', 3, 'd7', 'Tea', { veg: 1 }), it('Mercimek Soup', 'Red lentil, mint butter, lemon', 8, 'd8', 'Soups', { veg: 1 })],
    },
    {
      id: 'riad', name: 'Riad Marrakech', cuisine: 'Moroccan kitchen', img: 'moroccan', tagline: 'Tagines · couscous · mint tea',
      headline: 'Slow tagines and seven-vegetable couscous.', sub: 'Saffron, preserved lemon and ras el hanout — cooked in clay tagines and served under brass lanterns.',
      fd: "'Prata', Georgia, serif", fdw: 400, fb: "'Josefin Sans', system-ui, sans-serif",
      c: { bg: '#FBF3EA', surface: '#FFFCF8', soft: '#F3E1CF', ink: '#2B1A12', ink2: '#5C4334', muted: '#927866', line: '#EAD3BD', pri: '#B4471F', priInk: '#FFFFFF', acc: '#0E6E73', accInk: '#FFFFFF', dark: '#2A140C' },
      r: 22, btn: 'pill', up: false, promo: { t: 'Tagine for two + mint tea $49', code: 'MARHABA', min: 'Evenings' },
      addr: '312 Atlantic Ave, Brooklyn', phone: '(718) 555-0163', hours: '5:00 PM – 11:00 PM', rating: 4.8, reviews: 1290,
      cats: [['Tagines', 'd1'], ['Couscous', 'd2'], ['Soups', 'd3'], ['Grill', 'd4'], ['Salads', 'd5'], ['Pastilla', 'd6'], ['Tea', 'd7'], ['Sweets', 'd8']],
      menu: [it('Chicken Tagine', 'Preserved lemon, green olives, saffron', 24, 'd1', 'Tagines', { tag: 'Signature' }), it('Royal Couscous', 'Lamb, merguez, seven vegetables, broth', 27, 'd2', 'Couscous', { tag: 'For sharing' }), it('Harira', 'Tomato, lentil & chickpea soup, dates', 9, 'd3', 'Soups', { veg: 1 }), it('Lamb Brochettes', 'Cumin-rubbed skewers, harissa', 23, 'd4', 'Grill', { spice: 2 }), it('Zaalouk & Salads', 'Smoky aubergine, carrots, beet salad', 13, 'd5', 'Salads', { veg: 1 }), it('Chicken Pastilla', 'Flaky warqa, almonds, cinnamon sugar', 19, 'd6', 'Pastilla'), it('Mint Tea Pot', 'Gunpowder green tea, fresh mint', 7, 'd7', 'Tea', { veg: 1 }), it('Gazelle Horns', 'Almond paste pastries, orange blossom', 8, 'd8', 'Sweets', { veg: 1 })],
    },
    {
      id: 'lima', name: 'Lima Cevichería', cuisine: 'Peruvian & Nikkei', img: 'peruvian', tagline: 'Ceviche · pisco · brasa',
      headline: 'Tiger’s milk, ají amarillo, pure Lima.', sub: 'Line-caught ceviche, wok-fired lomo saltado and rotisserie chicken from the coast of Peru.',
      fd: "'Syne', system-ui, sans-serif", fdw: 800, fb: "'DM Sans', system-ui, sans-serif",
      c: { bg: '#F4FBF9', surface: '#FFFFFF', soft: '#DDF3EE', ink: '#0E2A2A', ink2: '#3C5655', muted: '#6E8786', line: '#CDE8E2', pri: '#0E8C7F', priInk: '#FFFFFF', acc: '#FF6B4A', accInk: '#FFFFFF', dark: '#082220' },
      r: 20, btn: 'pill', up: true, promo: { t: 'Free pisco sour with any ceviche', code: 'SALUD', min: 'Thu–Sun' },
      addr: '410 Amsterdam Ave, New York', phone: '(212) 555-0151', hours: '12:00 PM – 10:30 PM', rating: 4.8, reviews: 1540,
      cats: [['Ceviche', 'd1'], ['Wok', 'd2'], ['Brasa', 'd3'], ['Causa', 'd4'], ['Grill', 'd5'], ['Cocktails', 'd6'], ['Empanadas', 'd7'], ['Sweets', 'd8']],
      menu: [it('Ceviche Clásico', 'Sea bass, leche de tigre, red onion, sweet potato', 19, 'd1', 'Ceviche', { spice: 2, tag: 'Signature' }), it('Lomo Saltado', 'Wok-seared beef, tomato, onion, fries, rice', 26, 'd2', 'Wok', { tag: 'Bestseller' }), it('Pollo a la Brasa', 'Quarter rotisserie chicken, ají verde', 17, 'd3', 'Brasa', { spice: 1 }), it('Papas Rellenas', 'Stuffed potato, beef picadillo, salsa criolla', 12, 'd4', 'Causa'), it('Anticuchos', 'Grilled beef heart skewers, ají panca', 16, 'd5', 'Grill', { spice: 2 }), it('Pisco Sour', 'Pisco, lime, egg white, bitters', 14, 'd6', 'Cocktails', { veg: 1 }), it('Beef Empanadas (3)', 'Baked, raisins, olive, egg', 11, 'd7', 'Empanadas'), it('Alfajores', 'Dulce de leche shortbread cookies', 7, 'd8', 'Sweets', { veg: 1 })],
    },
    {
      id: 'island', name: 'Island Jerk Shack', cuisine: 'Caribbean grill', img: 'caribbean', tagline: 'Jerk · curry · rum punch',
      headline: 'Pimento smoke and scotch-bonnet heat.', sub: 'Jerk chicken smoked over pimento wood, curry goat and rum punch — Kingston flavour in Flatbush.',
      fd: "'Fredoka', system-ui, sans-serif", fdw: 700, fb: "'Nunito', system-ui, sans-serif",
      c: { bg: '#FFFBEA', surface: '#FFFFFF', soft: '#FFF1C2', ink: '#1C2414', ink2: '#48523C', muted: '#7A846C', line: '#F3E5A8', pri: '#0A7D3B', priInk: '#FFFFFF', acc: '#FFC400', accInk: '#1C2414', dark: '#0F2A18' },
      r: 24, btn: 'pill', up: false, promo: { t: 'Jerk Friday — family tray $45', code: 'YAHMON', min: 'Fridays' },
      addr: '1022 Flatbush Ave, Brooklyn', phone: '(718) 555-0172', hours: '11:00 AM – 11:00 PM', rating: 4.7, reviews: 2210,
      cats: [['Jerk', 'd1'], ['Rice & peas', 'd2'], ['Curry', 'd3'], ['Sides', 'd4'], ['Patties', 'd5'], ['Stews', 'd6'], ['Drinks', 'd7'], ['Seafood', 'd8']],
      menu: [it('Jerk Chicken', 'Pimento-smoked, scotch bonnet marinade', 17, 'd1', 'Jerk', { spice: 3, tag: 'Famous' }), it('Rice & Peas', 'Kidney beans, coconut milk, thyme', 6, 'd2', 'Rice & peas', { veg: 1 }), it('Curry Goat', 'Slow-braised, potato, roti or rice', 21, 'd3', 'Curry', { spice: 2, tag: 'Bestseller' }), it('Sweet Plantains', 'Ripe, caramelised, sea salt', 6, 'd4', 'Sides', { veg: 1 }), it('Beef Patty', 'Flaky golden crust, spiced beef', 5, 'd5', 'Patties', { spice: 1 }), it('Oxtail Stew', 'Butter beans, allspice, rich gravy', 26, 'd6', 'Stews'), it('Rum Punch', 'Dark rum, fruit juices, grenadine', 12, 'd7', 'Drinks', { veg: 1 }), it('Coconut Shrimp', 'Crispy shrimp, mango-chili dip', 15, 'd8', 'Seafood')],
    },
    {
      id: 'habesha', name: 'Habesha Kitchen', cuisine: 'Ethiopian', img: 'ethiopian', tagline: 'Injera · wot · coffee ceremony',
      headline: 'Shared from one platter, eaten by hand.', sub: 'Sourdough injera, berbere-spiced wots and a full coffee ceremony — the way it’s done in Addis Ababa.',
      fd: "'Libre Baskerville', Georgia, serif", fdw: 700, fb: "'Outfit', system-ui, sans-serif",
      c: { bg: '#FBF6EC', surface: '#FFFFFF', soft: '#F2E6CF', ink: '#26190F', ink2: '#56463A', muted: '#8C7B6B', line: '#E7D8BE', pri: '#2F6B3A', priInk: '#FFFFFF', acc: '#E0A21B', accInk: '#26190F', dark: '#1F150D' },
      r: 16, btn: 'square', up: false, promo: { t: 'Veggie combo for two $36', code: 'ENKUAN', min: 'Lunch daily' },
      addr: '1148 Amsterdam Ave, New York', phone: '(212) 555-0145', hours: '12:00 PM – 10:00 PM', rating: 4.8, reviews: 980,
      cats: [['Platters', 'd1'], ['Wot', 'd2'], ['Tibs', 'd3'], ['Lentils', 'd4'], ['Coffee', 'd5'], ['Kitfo', 'd6'], ['Starters', 'd7'], ['Veggie', 'd8']],
      menu: [it('Habesha Platter', 'Five wots and salad on sourdough injera', 32, 'd1', 'Platters', { tag: 'For sharing' }), it('Doro Wot', 'Chicken, egg, berbere, spiced butter', 21, 'd2', 'Wot', { spice: 3, tag: 'Signature' }), it('Beef Tibs', 'Sautéed beef, rosemary, jalapeño, onion', 22, 'd3', 'Tibs', { spice: 2 }), it('Misir Wot', 'Red lentils simmered in berbere', 14, 'd4', 'Lentils', { veg: 1, spice: 2 }), it('Coffee Ceremony', 'Roasted at your table, three rounds', 12, 'd5', 'Coffee', { veg: 1 }), it('Kitfo', 'Minced beef, mitmita, niter kibbeh, ayib', 24, 'd6', 'Kitfo', { spice: 2 }), it('Sambusa (3)', 'Crisp pastry, spiced lentils', 8, 'd7', 'Starters', { veg: 1 }), it('Atkilt Wot', 'Cabbage, carrot & potato, turmeric', 13, 'd8', 'Veggie', { veg: 1 })],
    },
    {
      id: 'aloha', name: 'Aloha Poke Co.', cuisine: 'Hawaiian poke bar', img: 'poke', tagline: 'Build-your-own bowls',
      headline: 'Fresh-cut fish. Your bowl, your way.', sub: 'Sushi-grade ahi and salmon, crunchy toppings and house sauces over rice or greens — ready in minutes.',
      fd: "'Sora', system-ui, sans-serif", fdw: 800, fb: "'Sora', system-ui, sans-serif",
      c: { bg: '#F2FAFC', surface: '#FFFFFF', soft: '#DCF1F6', ink: '#0B2730', ink2: '#3A5862', muted: '#6C8892', line: '#CBE6EE', pri: '#0582A8', priInk: '#FFFFFF', acc: '#FF7A59', accInk: '#FFFFFF', dark: '#05212B' },
      r: 26, btn: 'pill', up: false, promo: { t: 'Large bowl for a regular price', code: 'ALOHA', min: 'App orders' },
      addr: '75 Greenwich St, New York', phone: '(212) 555-0116', hours: '10:30 AM – 9:30 PM', rating: 4.7, reviews: 3410,
      cats: [['Signature', 'd1'], ['Ahi', 'd2'], ['Açaí', 'd3'], ['Rolls', 'd4'], ['Sides', 'd5'], ['Shrimp', 'd6'], ['Drinks', 'd7'], ['Vegan', 'd8']],
      menu: [it('Salmon Classic', 'Salmon, avocado, edamame, ponzu, sesame', 16, 'd1', 'Signature', { tag: 'Bestseller' }), it('Spicy Ahi', 'Ahi tuna, sriracha mayo, cucumber, nori', 17, 'd2', 'Ahi', { spice: 2 }), it('Açaí Bowl', 'Açaí, granola, banana, berries, honey', 12, 'd3', 'Açaí', { veg: 1 }), it('Rainbow Roll', 'Crab, avocado, salmon, tuna on top', 15, 'd4', 'Rolls'), it('Salted Edamame', 'Steamed, flaky sea salt', 5, 'd5', 'Sides', { veg: 1 }), it('Garlic Shrimp Bowl', 'Shrimp, mango, corn, cilantro lime', 17, 'd6', 'Shrimp', { spice: 1 }), it('Iced Matcha Latte', 'Ceremonial matcha, oat milk', 6, 'd7', 'Drinks', { veg: 1 }), it('Tofu Garden Bowl', 'Crispy tofu, greens, pickled ginger', 14, 'd8', 'Vegan', { veg: 1, tag: 'Vegan' })],
    },
    {
      id: 'delancey', name: 'Delancey Deli', cuisine: 'New York deli', img: 'deli', tagline: 'Hand-carved since 1931',
      headline: 'Pastrami piled high. Pickles on the house.', sub: 'Smoked for 14 hours and hand-carved to order on rye — a Lower East Side institution.',
      fd: "'Anton', Impact, sans-serif", fdw: 400, fb: "'Work Sans', system-ui, sans-serif",
      c: { bg: '#FBF8F1', surface: '#FFFFFF', soft: '#F1EBDC', ink: '#1E1B16', ink2: '#4D483E', muted: '#857E71', line: '#E3DBC8', pri: '#1D4E89', priInk: '#FFFFFF', acc: '#E8B12A', accInk: '#1E1B16', dark: '#161A22' },
      r: 8, btn: 'square', up: true, promo: { t: 'Free egg cream with any sandwich', code: 'NOSH', min: 'Weekdays' },
      addr: '205 E Houston St, New York', phone: '(212) 555-0131', hours: '8:00 AM – 11:00 PM', rating: 4.6, reviews: 6120,
      cats: [['Sandwiches', 'd1'], ['Bagels', 'd2'], ['Reubens', 'd3'], ['Soups', 'd4'], ['Pickles', 'd5'], ['Desserts', 'd6'], ['Shakes', 'd7'], ['Sides', 'd8']],
      menu: [it('Pastrami on Rye', 'Hand-carved, mustard, 14-hour smoke', 26, 'd1', 'Sandwiches', { tag: 'Legendary' }), it('Bagel & Lox', 'Nova lox, cream cheese, capers, onion', 16, 'd2', 'Bagels'), it('Classic Reuben', 'Corned beef, swiss, sauerkraut, russian', 24, 'd3', 'Reubens', { tag: 'Bestseller' }), it('Matzo Ball Soup', 'Chicken broth, dill, carrots', 11, 'd4', 'Soups'), it('Pickle Plate', 'Full & half sours, green tomatoes', 6, 'd5', 'Pickles', { veg: 1 }), it('NY Cheesecake', 'Dense, creamy, graham crust', 10, 'd6', 'Desserts', { veg: 1 }), it('Chocolate Egg Cream', 'Milk, seltzer, chocolate syrup', 6, 'd7', 'Shakes', { veg: 1 }), it('Potato Salad', 'Mustard, dill, celery', 6, 'd8', 'Sides', { veg: 1 })],
    },
    {
      id: 'himalaya', name: 'Himalaya Momo House', cuisine: 'Nepali & Tibetan', img: 'nepali', tagline: 'Momo · thukpa · chai',
      headline: 'Hand-pleated momo, steamed to order.', sub: 'Dumplings folded every morning, dal bhat like home and spiced chai from the foothills of Kathmandu.',
      fd: "'Bitter', Georgia, serif", fdw: 800, fb: "'Poppins', system-ui, sans-serif",
      c: { bg: '#F7F7FB', surface: '#FFFFFF', soft: '#E9E8F5', ink: '#1B1A2E', ink2: '#47465E', muted: '#7B7A92', line: '#DCDBEC', pri: '#5B2A86', priInk: '#FFFFFF', acc: '#F2542D', accInk: '#FFFFFF', dark: '#191428' },
      r: 18, btn: 'pill', up: false, promo: { t: 'Momo Monday — 20 pieces $18', code: 'NAMASTE', min: 'Mondays' },
      addr: '37-12 74th St, Queens', phone: '(718) 555-0109', hours: '11:00 AM – 10:30 PM', rating: 4.8, reviews: 1870,
      cats: [['Momo', 'd1'], ['Steamed', 'd2'], ['Thali', 'd3'], ['Soups', 'd4'], ['Grill', 'd5'], ['Noodles', 'd6'], ['Chai', 'd7'], ['Sides', 'd8']],
      menu: [it('Chicken Momo (10)', 'Steamed, sesame-tomato achar', 14, 'd1', 'Momo', { spice: 1, tag: 'Bestseller' }), it('Veg Momo (10)', 'Cabbage, paneer, ginger, coriander', 12, 'd2', 'Steamed', { veg: 1 }), it('Dal Bhat Set', 'Lentils, rice, curry, greens, pickle', 18, 'd3', 'Thali', { veg: 1, tag: 'Like home' }), it('Thukpa', 'Tibetan noodle soup, vegetables, chili', 15, 'd4', 'Soups', { spice: 2 }), it('Sekuwa', 'Charcoal-grilled spiced lamb skewers', 19, 'd5', 'Grill', { spice: 2 }), it('Chow Mein', 'Wok-tossed noodles, vegetables, soy', 13, 'd6', 'Noodles'), it('Masala Chai', 'Black tea, milk, cardamom, ginger', 4, 'd7', 'Chai', { veg: 1 }), it('Aloo Achar', 'Spiced potatoes, sesame, lemon', 8, 'd8', 'Sides', { veg: 1, spice: 1 })],
    },
    {
      id: 'chengdu', name: 'Chengdu Fire', cuisine: 'Sichuan & hot pot', img: 'sichuan', tagline: 'Málà · hot pot · noodles',
      headline: 'Numbing, spicy, unforgettable.', sub: 'Bubbling málà hot pot, hand-pulled dan dan noodles and Sichuan peppercorn everything.',
      fd: "'Oswald', Impact, sans-serif", fdw: 700, fb: "'Noto Sans', system-ui, sans-serif",
      c: { bg: '#140C0B', surface: '#1F1514', soft: '#2A1C1A', ink: '#F8ECE8', ink2: '#D9C4BE', muted: '#A08B85', line: '#3A2926', pri: '#E8352B', priInk: '#FFFFFF', acc: '#F5B82E', accInk: '#140C0B', dark: '#0A0606' },
      r: 12, btn: 'square', up: true, dark: 1, promo: { t: 'Hot pot for 2 — free broth upgrade', code: 'MALA', min: 'Dinner' },
      addr: '41-28 Main St, Flushing', phone: '(718) 555-0188', hours: '11:30 AM – 1:00 AM', rating: 4.7, reviews: 2950,
      cats: [['Tofu', 'd1'], ['Noodles', 'd2'], ['Wok', 'd3'], ['Hot pot', 'd4'], ['Dumplings', 'd5'], ['Fish', 'd6'], ['Snacks', 'd7'], ['Drinks', 'd8']],
      menu: [it('Mapo Tofu', 'Silken tofu, minced pork, doubanjiang, peppercorn', 16, 'd1', 'Tofu', { spice: 3, tag: 'Málà' }), it('Dan Dan Noodles', 'Hand-pulled, chili oil, pork, peanuts', 14, 'd2', 'Noodles', { spice: 2, tag: 'Bestseller' }), it('Kung Pao Chicken', 'Peanuts, dried chili, scallion', 18, 'd3', 'Wok', { spice: 2 }), it('Málà Hot Pot (2)', 'Spicy beef-tallow broth, 12 dippers', 58, 'd4', 'Hot pot', { spice: 3 }), it('Chili Oil Wontons', 'Pork wontons, black vinegar, garlic', 12, 'd5', 'Dumplings', { spice: 2 }), it('Boiled Fish in Chili', 'Sea bass, bean sprouts, sizzling oil', 28, 'd6', 'Fish', { spice: 3 }), it('Scallion Pancake', 'Flaky, crisp, soy dip', 8, 'd7', 'Snacks', { veg: 1 }), it('Brown Sugar Boba', 'Milk tea, tapioca pearls', 7, 'd8', 'Drinks', { veg: 1 })],
    },
  ];

  const KEY = 'sapience-theme';
  S.getTheme = () => { let id; try { id = localStorage.getItem(KEY); } catch (e) { } return S.THEMES.find((t) => t.id === id) || S.THEMES[0]; };
  S.setTheme = (id) => { try { localStorage.setItem(KEY, id); } catch (e) { } S.TH = S.getTheme(); };
  /* ?theme=<id> opens a page in a given theme; ?shot=1 hides design tools (used for catalog screenshots) */
  try { const q = new URLSearchParams(location.search); if (q.get('theme')) localStorage.setItem(KEY, q.get('theme')); if (q.get('shot')) document.documentElement.classList.add('shot'); const w = parseInt(q.get('w'), 10); if (w) { const s = document.createElement('style'); s.textContent = `#vp{width:${w}px!important;max-width:${w}px!important;margin:0!important;left:0!important;right:auto!important}`; document.head.appendChild(s); } } catch (e) { }
  S.TH = S.getTheme();
  S.timg = (t, k) => `assets/img/themes/${t.img}/${k}.jpg`;
  const BADGE = { masala: 'Veg & non-veg cuisine', trattoria: 'Handmade pasta daily', kiku: 'Omakase · à la carte', smoke: 'Slow-smoked daily', petit: 'Baked fresh hourly', verde: 'Plant-forward · GF options', taqueria: 'Street food · mezcal bar', noir: 'Tasting menu · wine pairing', dragon: 'Dim sum all day', stack: 'Smash burgers · shakes', siam: 'Wok-fired street food', seoul: 'Tabletop charcoal grill', aegean: 'Island mezze & grill', primecut: 'USDA Prime · dry-aged', harbor: '14 oyster varieties', cedar: 'Mezze & charcoal grill', sunny: 'Breakfast served 24/7', scoop: 'Churned fresh daily', pho: '12-hour bone broth', tapas: 'Tapas · paella · sangria', forno: 'Wood-fired · 48h dough', anatolia: 'Charcoal kebab grill', riad: 'Clay-pot tagines', lima: 'Ceviche & pisco bar', island: 'Pimento-smoked jerk', habesha: 'Injera · veggie-friendly', aloha: 'Build your own bowl', delancey: 'Hand-carved pastrami', himalaya: 'Hand-pleated momo', chengdu: 'Málà hot pot' };
  /* Design skin for the 20 additional themes — header, hero, hero edge, cards, categories, footer.
     The original 10 themes have no skin and render exactly as before. */
  const SK = {
    siam: ['brand', 'split', 'slant', 'outline', 'tile', 'brand', "'Pacifico', cursive"],
    seoul: ['glass', 'center', 'flat', 'overlay', 'pill', 'dark', "'Caveat', cursive"],
    aegean: ['light', 'card', 'wave', 'flat', 'round', 'light', "'Dancing Script', cursive"],
    primecut: ['dark', 'bottom', 'flat', 'outline', 'tile', 'dark', "'Pinyon Script', cursive"],
    harbor: ['light', 'left', 'wave', 'shadow', 'round', 'brand', "'Yellowtail', cursive"],
    cedar: ['brand', 'center', 'zig', 'flat', 'round', 'dark', "'Satisfy', cursive"],
    sunny: ['brand', 'split', 'zig', 'outline', 'pill', 'brand', "'Pacifico', cursive"],
    scoop: ['candy', 'center', 'wave', 'flat', 'round', 'light', "'Pacifico', cursive"],
    pho: ['light', 'split', 'flat', 'shadow', 'pill', 'light', "'Caveat', cursive"],
    tapas: ['dark', 'card', 'slant', 'overlay', 'tile', 'brand', "'Satisfy', cursive"],
    forno: ['light', 'oven', 'curve', 'overlay', 'round', 'dark', "'Dancing Script', cursive"],
    anatolia: ['dark', 'center', 'slant', 'shadow', 'tile', 'brand', "'Kaushan Script', cursive"],
    riad: ['glass', 'card', 'zig', 'outline', 'round', 'dark', "'Satisfy', cursive"],
    lima: ['brand', 'left', 'wave', 'flat', 'pill', 'light', "'Caveat', cursive"],
    island: ['brand', 'left', 'wave', 'overlay', 'pill', 'brand', "'Pacifico', cursive"],
    habesha: ['dark', 'split', 'curve', 'outline', 'round', 'dark', "'Dancing Script', cursive"],
    aloha: ['light', 'center', 'flat', 'flat', 'pill', 'brand', "'Yellowtail', cursive"],
    delancey: ['light', 'left', 'zig', 'outline', 'tile', 'dark', "'Yellowtail', cursive"],
    himalaya: ['peak', 'split', 'slant', 'shadow', 'round', 'light', "'Caveat', cursive"],
    chengdu: ['dark', 'card', 'flat', 'overlay', 'pill', 'brand', "'Kaushan Script', cursive"],
  };
  const SKK = ['hd', 'he', 'ed', 'cd', 'ct', 'ft'];
  S.THEMES.forEach((t) => {
    t.badge = BADGE[t.id]; t.fs = t.id === 'noir' ? "'Pinyon Script', cursive" : "'Kaushan Script', cursive";
    const s = SK[t.id]; if (s) { t.sk = SKK.map((k, i) => `${k}-${s[i]}`).join(' '); t.fs = s[6]; }
  });
  S.tvars0 = (t) => { const c = t.c; return `--t-bg:${c.bg};--t-surface:${c.surface};--t-soft:${c.soft};--t-ink:${c.ink};--t-ink2:${c.ink2};--t-muted:${c.muted};--t-line:${c.line};--t-pri:${c.pri};--t-pri-ink:${c.priInk};--t-acc:${c.acc};--t-acc-ink:${c.accInk};--t-dark:${c.dark};--t-r:${t.r}px;--t-rs:${Math.min(t.r, 12)}px;--t-fd:${t.fd};--t-fdw:${t.fdw};--t-fb:${t.fb}`; };
  const HL = { masala: '#F2B33D', trattoria: '#E8C27A', kiku: '#C9A86A', smoke: '#F2B33D', petit: '#F4B6C2', verde: '#C6E86B', taqueria: '#FFC23A', noir: '#C9A35B', dragon: '#E8B923', stack: '#FFC72C', siam: '#F7C948', seoul: '#FF7AA8', aegean: '#F7D27A', primecut: '#E7BE6A', harbor: '#FF9C8F', cedar: '#E9A876', sunny: '#FFD23F', scoop: '#FFB3D4', pho: '#F5C542', tapas: '#FFCF5A', forno: '#FF6B57', anatolia: '#F0C060', riad: '#F2C38B', lima: '#FFB199', island: '#FFD84D', habesha: '#F2C14E', aloha: '#FFB199', delancey: '#F4C542', himalaya: '#FF9F80', chengdu: '#F5B82E' };
  S.tvars = (t) => `--t-fs:${t.fs};--t-hl:${t.hl || HL[t.id] || t.c.acc};` + S.tvars0(t);
  S.tcls = (t) => `tw tw-${t.id} b-${t.btn} nav-${t.nav} ${t.up ? 'up' : ''} ${t.dark ? 'is-dark' : ''}${t.sk ? ' nx ' + t.sk : ''}`;
  S.twrap = (t, html, extra = '') => `<div class="${S.tcls(t)} ${extra}" style="${S.tvars(t)}">${html}</div>`;
  S.tfonts = () => {
    if (document.getElementById('tfonts')) return;
    const l = document.createElement('link'); l.id = 'tfonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Yeseva+One&family=Mulish:wght@400..800&family=Cormorant+Garamond:ital,wght@0,500..700;1,500..700&family=Lato:wght@400;700;900&family=Shippori+Mincho:wght@600;700;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Bebas+Neue&family=Barlow:wght@400;500;600;700&family=DM+Serif+Display&family=Nunito:wght@400..800&family=Outfit:wght@400..800&family=Lilita+One&family=Rubik:wght@400..700&family=Cormorant:wght@400..700&family=Montserrat:wght@300..700&family=Marcellus&family=Noto+Sans:wght@400..700&family=Archivo+Black&family=Archivo:wght@400..800&family=Kaushan+Script&family=Pinyon+Script&family=Righteous&family=Space+Grotesk:wght@500;700&family=Prata&family=Josefin+Sans:wght@400;600;700&family=Libre+Baskerville:wght@400;700&family=Abril+Fatface&family=Fredoka:wght@500;700&family=Pacifico&family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400..700&family=Alfa+Slab+One&family=Work+Sans:wght@400..700&family=Syne:wght@700;800&family=Sora:wght@400..800&family=Anton&family=Bitter:wght@700;800&family=Poppins:wght@400;500;600;700&family=Oswald:wght@500;700&family=Caveat:wght@600;700&family=Dancing+Script:wght@600;700&family=Yellowtail&family=Satisfy&display=swap';
    document.head.appendChild(l);
  };
  S.tfonts();
  S.spice = (n = 0) => n ? `<span class="spice" title="Spice level ${n}/3">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}">${S.icon('flame', 12)}</i>`).join('')}</span>` : '';
  S.vdot = (veg) => `<span class="vd ${veg ? 'veg' : 'nv'}" title="${veg ? 'Vegetarian' : 'Non-vegetarian'}"></span>`;
})();
