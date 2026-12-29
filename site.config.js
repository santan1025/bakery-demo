// =====================================================================
//  SITE SETTINGS — the ONLY file you need to edit for a new client.
//  Change the values below, add the client's photos to /public/photos,
//  then run `npm run build`. See SETUP.md for the full checklist.
// =====================================================================

const siteConfig = {
  // ---------- Demo mode ----------
  // true  = shows a thin "Sample site" strip at the top (for the sales demo)
  // false = normal client website (ALWAYS set false for a paying client)
  demo: {
    enabled: true,
    text: 'This is a sample bakery website built by Yatharthaya Enterprises.',
    linkText: 'Get one for your shop',
    linkUrl: 'https://yatharthayaenterprise.com',
    // Added above every WhatsApp message while demo mode is on, so test orders are easy to spot.
    messageLabel: 'Test order from the sample bakery website',
  },

  // ---------- Business basics ----------
  business: {
    name: 'Kesar & Crumb',
    shortName: 'Kesar & Crumb',
    tagline: 'Your neighbourhood bakehouse',
    // Path inside /public, e.g. '/logo.png'. Leave '' to use a text badge.
    logo: '',
    logoText: 'K&C', // shown in the round badge when there is no logo image
    description:
      'Fresh cakes, pastries and eggless bakes made every morning. Order on WhatsApp for pickup or delivery.',
    foundedYear: 2019,
    url: 'https://example.com', // the client's real domain, used for SEO tags
  },

  // ---------- Colours & fonts ----------
  // Any CSS colour works. Keep "ink" dark and "paper" light so text stays readable.
  theme: {
    primary: '#F4A300',   // main brand colour: hero band, buttons
    primaryInk: '#3A1A10', // text colour placed ON the primary colour
    second: '#F9C9D4',    // second colour band (cake builder, highlights)
    accent: '#C2185B',    // small highlights: prices, badges
    ink: '#3A1A10',       // main text colour (also the dark bands)
    paper: '#FFFDF8',     // page background
    soft: '#FFF1D6',      // light panels
    // Google Fonts names (https://fonts.google.com). Headings + body text.
    headingFont: 'Shrikhand',
    bodyFont: 'Mukta',
  },

  // ---------- Contact ----------
  contact: {
    phone: '+91 84548 86933',        // shown on the site and used for "Call"
    whatsapp: '918454886933',         // country code + number, digits only, e.g. '919876543210'. The demo uses our own number
    email: 'hello@example.com',
    addressLines: ['Shop 4, Sample Arcade', 'Your road, your area'],
    // What Google Maps should search for. Use the shop's exact Google Maps name if it has one.
    // Leave '' to show a "your map goes here" box (demo only).
    mapQuery: '',
    instagram: 'https://instagram.com/',
    facebook: '',
    // Optional: free key from https://web3forms.com to ALSO email form messages.
    // Leave '' and the contact form sends the message on WhatsApp instead.
    web3formsKey: '',
  },

  // ---------- Opening hours (24h clock, closed: true for holidays) ----------
  hours: [
    { day: 'Monday', open: '09:00', close: '22:00' },
    { day: 'Tuesday', open: '09:00', close: '22:00' },
    { day: 'Wednesday', open: '09:00', close: '22:00' },
    { day: 'Thursday', open: '09:00', close: '22:00' },
    { day: 'Friday', open: '09:00', close: '22:30' },
    { day: 'Saturday', open: '09:00', close: '22:30' },
    { day: 'Sunday', open: '10:00', close: '22:30' },
  ],

  // ---------- Home page text ----------
  home: {
    heroTitle: 'Baked this morning, a few lanes from you',
    heroKicker: 'Kesar & Crumb',
    heroText:
      'Celebration cakes, tea-time pastries and eggless bakes from our own kitchen. Pick your cake, send the order on WhatsApp, collect it fresh.',
    heroImage: '', // a photo like '/photos/hero.jpg'. Leave '' to draw the cake below.
    heroArt: { sponge: '#F6D58E', cream: '#FFF6E5', drip: '#E89B1E', top: 'gold', tiers: 2 },
    stampText: 'Baked fresh every morning · Eggless too · ',
    highlights: [
      { title: '100% eggless options', text: 'Every cake on our menu can be made eggless.' },
      { title: 'Same-day orders', text: 'Order before 2 PM for regular cakes the same evening.' },
      { title: 'Free delivery nearby', text: 'Within 3 km of the shop on orders above ₹800.' },
    ],
    aboutTitle: 'A small kitchen with a big oven',
    aboutText: [
      'Kesar & Crumb started as a home kitchen taking birthday orders from neighbours. Today we bake from a small shop, still by hand and still every morning.',
      'We use real butter, Belgian chocolate and fresh fruit, and we will happily change a recipe for your family’s taste.',
    ],
    featuredIds: ['truffle', 'rasmalai', 'red-velvet'], // menu item ids shown on the home page
  },

  // ---------- Order form (in the "Your order" panel) ----------
  order: {
    sameDayCutoff: '14:00', // after this time the earliest date is tomorrow
    customLeadDays: 2,      // days needed for a cake made in the cake builder
    slots: ['10 AM to 12 PM', '12 PM to 3 PM', '3 PM to 6 PM', '6 PM to 9 PM'],
    deliveryNote: 'Free within 3 km on orders above ₹800. The shop confirms any other delivery charge.',
  },

  // ---------- How ordering works (shown as numbered steps) ----------
  steps: [
    { title: 'Pick or design your cake', text: 'Choose from the menu, or build your own below with flavour, frosting and message.' },
    { title: 'Choose the day and send', text: 'Pick pickup or delivery, a date and a time. WhatsApp opens with your order already typed.' },
    { title: 'We confirm and bake', text: 'We reply with the final price and pickup or delivery time, usually within 15 minutes.' },
  ],

  // ---------- Occasions ----------
  occasions: [
    { name: 'Birthdays', text: 'Name cakes, kids’ themes, number candles', art: { sponge: '#FFE08A', cream: '#BFE3FF', top: 'candles' } },
    { name: 'Anniversaries', text: 'Two-tier cakes with fresh flowers', art: { sponge: '#FFF3D6', cream: '#FFFFFF', top: 'flowers', tiers: 2 } },
    { name: 'Festivals', text: 'Rasmalai, gulkand and kesar specials', art: { sponge: '#F6D58E', cream: '#FFE9B8', top: 'gold' } },
    { name: 'Office orders', text: 'Cupcake boxes and brownie trays for 20+', art: { sponge: '#F4C77B', cream: '#FFD1DC', top: 'cupcake' } },
  ],

  // ---------- Custom cake builder ----------
  // Price = flavour price per kg × weight + frosting extra + topping extra + tier extra (+ eggless extra).
  builder: {
    enabled: true,
    flavours: [
      { name: 'Vanilla', sponge: '#FBE3A6', perKg: 900 },
      { name: 'Chocolate', sponge: '#5B3423', perKg: 1050 },
      { name: 'Red velvet', sponge: '#B3192E', perKg: 1150 },
      { name: 'Rasmalai', sponge: '#F6D58E', perKg: 1250 },
      { name: 'Butterscotch', sponge: '#E0A458', perKg: 950 },
    ],
    frostings: [
      { name: 'Fresh cream', cream: '#FFFFFF', extra: 0 },
      { name: 'Rose pink', cream: '#F9C9D4', extra: 0 },
      { name: 'Sky blue', cream: '#CDE7FA', extra: 0 },
      { name: 'Kesar yellow', cream: '#FFE3A0', extra: 0 },
      { name: 'Chocolate ganache', cream: '#4A2717', extra: 150 },
    ],
    toppings: [
      { name: 'Sprinkles', top: 'sprinkles', extra: 0 },
      { name: 'Fresh fruit', top: 'fruit', extra: 120 },
      { name: 'Pistachio', top: 'nuts', extra: 150 },
      { name: 'Flowers', top: 'flowers', extra: 200 },
      { name: 'Gold leaf', top: 'gold', extra: 250 },
      { name: 'Candles', top: 'candles', extra: 40 },
    ],
    drips: [
      { name: 'No drip', color: '' },
      { name: 'Chocolate', color: '#4A2717' },
      { name: 'Caramel', color: '#C77A2B' },
      { name: 'Strawberry', color: '#E05578' },
    ],
    weights: [0.5, 1, 1.5, 2, 3],
    tierExtra: { 1: 0, 2: 400, 3: 900 },
    minWeightForTiers: { 2: 2, 3: 3 },
    egglessExtra: 50, // per kg
    messageMax: 24,
  },

  // ---------- Menu ----------
  // Each item: id (unique, no spaces), name, category id, description,
  // prices: { 'size': price }  OR  price: number,  eggless: true/false,
  // bestseller: true/false, photo: '/photos/x.jpg' (optional).
  // Without a photo the site draws a cake using `art` colours.
  menuCategories: [
    { id: 'cakes', name: 'Cakes' },
    { id: 'pastries', name: 'Pastries & slices' },
    { id: 'cupcakes', name: 'Cupcakes & jars' },
    { id: 'savoury', name: 'Savoury bakes' },
  ],
  menu: [
    { id: 'truffle', category: 'cakes', name: 'Chocolate truffle', description: 'Dark chocolate sponge layered with silky ganache.', prices: { '500 g': 550, '1 kg': 1050 }, eggless: true, bestseller: true, art: { sponge: '#5B3423', cream: '#3A1F14', top: 'drip' } },
    { id: 'rasmalai', category: 'cakes', name: 'Rasmalai cake', description: 'Saffron milk sponge, rasmalai cream and pistachio.', prices: { '500 g': 650, '1 kg': 1250 }, eggless: true, bestseller: true, art: { sponge: '#F6D58E', cream: '#FFF3D6', top: 'nuts' } },
    { id: 'red-velvet', category: 'cakes', name: 'Red velvet', description: 'Classic red velvet with cream cheese frosting.', prices: { '500 g': 600, '1 kg': 1150 }, eggless: true, bestseller: true, art: { sponge: '#B3192E', cream: '#FFF8F0', top: 'crumbs' } },
    { id: 'birthday', category: 'cakes', name: 'Rainbow birthday cake', description: 'Vanilla sponge, sprinkles and a name of your choice.', prices: { '1 kg': 1100, '2 kg': 2100 }, eggless: true, art: { sponge: '#FFE08A', cream: '#FFD1DC', top: 'candles' } },
    { id: 'mango', category: 'cakes', name: 'Fresh fruit cake', description: 'Light vanilla sponge with seasonal fruit and fresh cream.', prices: { '500 g': 520, '1 kg': 990 }, eggless: true, art: { sponge: '#FFE7A8', cream: '#FFFFFF', top: 'fruit' } },
    { id: 'biscoff', category: 'cakes', name: 'Lotus Biscoff', description: 'Caramel biscuit cream with a crunchy biscuit top.', prices: { '500 g': 700, '1 kg': 1350 }, eggless: true, art: { sponge: '#C98B4E', cream: '#E9C08F', top: 'drip' } },

    { id: 'pastry-choco', category: 'pastries', name: 'Choco fudge pastry', description: 'A thick slice of our truffle cake.', price: 120, eggless: true, art: { sponge: '#5B3423', cream: '#3A1F14', top: 'cherry', slice: true } },
    { id: 'pastry-pine', category: 'pastries', name: 'Pineapple pastry', description: 'The tea-time classic, light and fresh.', price: 90, eggless: true, art: { sponge: '#FFE7A8', cream: '#FFFFFF', top: 'cherry', slice: true } },
    { id: 'brownie', category: 'pastries', name: 'Walnut brownie', description: 'Fudgy centre, crackly top, toasted walnuts.', price: 110, eggless: false, art: { sponge: '#4A2717', cream: '#4A2717', top: 'nuts', slice: true } },

    { id: 'cupcake-vanilla', category: 'cupcakes', name: 'Vanilla cupcakes (box of 6)', description: 'Soft vanilla cupcakes with buttercream swirls.', price: 420, eggless: true, art: { sponge: '#F4C77B', cream: '#FFD1DC', top: 'cupcake' } },
    { id: 'jar-tiramisu', category: 'cupcakes', name: 'Tiramisu jar', description: 'Coffee-soaked sponge and mascarpone cream in a jar.', price: 180, eggless: true, art: { sponge: '#8A5A3B', cream: '#F7EBDD', top: 'jar' } },

    { id: 'puff', category: 'savoury', name: 'Paneer tikka puff', description: 'Flaky puff pastry with spiced paneer.', price: 60, eggless: true, art: { sponge: '#E7B565', cream: '#D99A3F', top: 'puff' } },
    { id: 'quiche', category: 'savoury', name: 'Corn & cheese quiche', description: 'Buttery crust, sweet corn and three cheeses.', price: 140, eggless: false, art: { sponge: '#E9B04F', cream: '#F6D27A', top: 'puff' } },
  ],
  menuNote: 'Prices include taxes. Names, messages and photo prints on cakes are free.',

  // ---------- Photo gallery ----------
  // photo: '/photos/x.jpg' for real photos. `art` draws a cake when no photo is given.
  gallery: [
    { caption: 'Two-tier wedding cake', tag: 'Celebration', art: { sponge: '#FFF3D6', cream: '#FFFFFF', top: 'flowers', tiers: 2 } },
    { caption: 'Unicorn birthday cake', tag: 'Kids', art: { sponge: '#FFD1DC', cream: '#E6D4FF', top: 'candles' } },
    { caption: 'Rasmalai for Diwali', tag: 'Festive', art: { sponge: '#F6D58E', cream: '#FFF3D6', top: 'nuts' } },
    { caption: 'Chocolate drip cake', tag: 'Celebration', art: { sponge: '#5B3423', cream: '#3A1F14', top: 'drip' } },
    { caption: 'Cupcake tower', tag: 'Kids', art: { sponge: '#F4C77B', cream: '#BFE3FF', top: 'cupcake' } },
    { caption: 'Fresh fruit anniversary cake', tag: 'Celebration', art: { sponge: '#FFE7A8', cream: '#FFFFFF', top: 'fruit' } },
    { caption: 'Three-tier engagement cake', tag: 'Celebration', art: { sponge: '#FFE08A', cream: '#FCE4EC', top: 'flowers', tiers: 3 } },
    { caption: 'Office party brownies', tag: 'Corporate', art: { sponge: '#4A2717', cream: '#4A2717', top: 'nuts', slice: true } },
  ],

  // ---------- Reviews ----------
  // Use ONLY real reviews for a client (copy from their Google reviews, with permission).
  // With an empty list the demo shows the `reviewsEmpty` text instead.
  reviewsLabel: '',
  reviews: [],
  reviewsEmpty: 'Your real Google reviews go here. We never write made-up reviews, so this sample shop has none yet.',

  // ---------- FAQ ----------
  faq: [
    { q: 'How do I place an order?', a: 'Add items on the Menu page and choose a date and tap “Send order on WhatsApp”, or fill the contact form. We confirm the price and time on WhatsApp.' },
    { q: 'Are your cakes eggless?', a: 'Every cake can be made eggless. Brownies and quiche contain egg.' },
    { q: 'How early should I order a custom cake?', a: 'Regular cakes: same day if you order before 2 PM. Custom designs and tiered cakes: 2 to 3 days ahead.' },
    { q: 'Do you deliver?', a: 'Yes, free within 3 km of the shop on orders above ₹800. Further areas are charged at actual cost.' },
    { q: 'How can I pay?', a: 'UPI, card or cash at pickup. For custom cakes we take a 50% advance on UPI.' },
  ],

  // ---------- SEO ----------
  seo: {
    title: 'Kesar & Crumb | Fresh cakes and bakery',
    description:
      'Order fresh eggless cakes, pastries and custom celebration cakes. Same-day orders on WhatsApp.',
  },
};

module.exports = siteConfig;
