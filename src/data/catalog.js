export const SITE_URL = 'https://www.laalji.in';
export const CANONICAL_HOME_URL = 'https://www.laalji.in/';
export const BUSINESS_NAME = 'Laalji Associates';
export const WHATSAPP_NUMBER = '919120222909';
export const PHONE_DISPLAY = '+91 9120222909';
export const PHONE_HREF = 'tel:+919120222909';
export const EMAIL_ADDRESS = 'laaljigkp@gmail.com';
export const EMAIL_HREF = 'mailto:laaljigkp@gmail.com';
export const DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=26.7578,83.3768222';

export const BUSINESS_ADDRESS = {
  streetAddress: 'Dwarikapuri Colony, Rajendra Nagar, Gorakhnath Road',
  addressLocality: 'Gorakhpur',
  addressRegion: 'Uttar Pradesh',
  postalCode: '273015',
  addressCountry: 'IN',
  countryName: 'India',
};

export const BUSINESS_GEO = {
  latitude: 26.7578,
  longitude: 83.3768222,
};

export const SERVICE_AREAS = [
  'Gorakhpur',
  'Kushinagar',
  'Deoria',
  'Basti',
  'Maharajganj',
  'Sant Kabir Nagar',
  'Azamgarh',
  'Uttar Pradesh',
];

export const WORKING_HOURS = {
  summary: 'Monday – Saturday: 8:00 AM – 7:00 PM',
  sunday: 'Sunday: By Appointment',
  opens: '08:00',
  closes: '19:00',
  days: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ],
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const OG_IMAGES = {
  home: {
    url: '/images/og/home-og.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Laalji Associates paper cup manufacturing unit in Gorakhpur',
  },
  about: {
    url: '/images/og/about-og.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Paper cup manufacturing range and machinery at Laalji Associates, Gorakhpur',
  },
  products: {
    url: '/images/og/products-og.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Graduated 50 ml to 250 ml disposable paper cup range from Laalji Associates',
  },
  facility: {
    url: '/images/og/facility-og.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Wide production floor inside Laalji Associates paper cup manufacturing facility',
  },
};

/**
 * Single source of truth for the six disposable paper cup capacities.
 */
export const PRODUCTS = [
  {
    id: 'cup-50ml',
    slug: '50ml-espresso-paper-cup',
    size: '50 ml',
    ozApprox: '~1.7 oz',
    name: '50 ml Espresso & Tasting Paper Cup',
    desc: '50 ml plain white paper cup for espresso, tasting portions, and compact sample servings.',
    detailedDesc:
      'A compact 50 ml (~1.7 fl oz) plain white disposable paper cup designed for espresso shots, tasting counters, prasad portions, and compact beverage samples.',
    useCases: [
      'Espresso & coffee sampler shots',
      'Tasting counters & product demos',
      'Compact hospitality & small servings',
    ],
    spec: 'Plain White',
    finish: 'Smooth plain white exterior suitable for compact servings',
    packagingNote:
      'Packed in clean nested sleeves inside bulk cartons; case count confirmed per order.',
    seoTitle: '50 ml Espresso Paper Cup, Gorakhpur',
    seoDescription:
      'Wholesale 50 ml (1.7 oz) plain paper cups in Gorakhpur for espresso shots & tasting counters. Direct quotes from Laalji Associates.',
    img: '/images/products/50ml-espresso-paper-cup.webp',
    alt: '50 ml plain white disposable espresso paper cup by Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 50 ml Espresso & Tasting Paper Cups.',
  },
  {
    id: 'cup-80ml',
    slug: '80ml-tea-chai-paper-cup',
    size: '80 ml',
    ozApprox: '~2.7 oz',
    name: '80 ml Tea / Chai Paper Cup',
    desc: '80 ml red printed paper cup suited for everyday tea, masala chai, and hot beverage service.',
    detailedDesc:
      'A classic 80 ml (~2.7 fl oz) red printed disposable tea glass built for high-turnover chai stalls, station kiosks, offices, canteens, and regular daily tea service.',
    useCases: [
      'Street tea stalls & high-volume chai counters',
      'Office pantries & staff canteens',
      'Kiosks, travel counters & shops',
    ],
    spec: 'Chai & Tea',
    finish: 'Classic red printed motif for hot tea and chai stalls',
    packagingNote:
      'Supplied in bulk sleeves and master cartons tailored for tea wholesalers and retailers.',
    seoTitle: '80 ml Tea & Chai Paper Cup, Gorakhpur',
    seoDescription:
      'Bulk 80 ml (2.7 oz) tea and chai paper cups from Laalji Associates, Gorakhpur for stalls, offices and custom print wholesale orders.',
    img: '/images/products/80ml-tea-chai-paper-cup.webp',
    alt: '80 ml red printed disposable tea and chai paper cup by Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 80 ml Tea / Chai Paper Cups.',
  },
  {
    id: 'cup-100ml',
    slug: '100ml-coffee-paper-glass',
    size: '100 ml',
    ozApprox: '~3.4 oz',
    name: '100 ml Coffee Paper Glass',
    desc: '100 ml patterned brown paper glass for brewed coffee, tea, and measured beverage service.',
    detailedDesc:
      'A 100 ml (~3.4 fl oz) brown botanical paper glass tailored for brewed coffee, vending machines, corporate meetings, cafe takeaways, and balanced hot beverage pours.',
    useCases: [
      'Brewed coffee & vending machine counters',
      'Corporate hospitality & conference tables',
      'Cafes & quick-service beverage bars',
    ],
    spec: 'Coffee Print',
    finish: 'Warm brown coffee and botanical motif finish',
    packagingNote:
      'Bulk carton packing organized for coffee vendors, corporate buyers, and regional stockists.',
    seoTitle: '100 ml Coffee Paper Glass, Gorakhpur',
    seoDescription:
      'Wholesale 100 ml (3.4 oz) disposable coffee paper glasses in Gorakhpur for cafes, vending counters and offices. Contact Laalji Associates.',
    img: '/images/products/100ml-coffee-paper-glass.webp',
    alt: '100 ml brown botanical printed coffee paper glass by Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 100 ml Coffee Paper Glasses.',
  },
  {
    id: 'cup-150ml',
    slug: '150ml-beverage-paper-cup',
    size: '150 ml',
    ozApprox: '~5 oz',
    name: '150 ml Beverage Paper Cup',
    desc: '150 ml yellow printed paper cup for everyday water, tea, and general beverage service.',
    detailedDesc:
      'A versatile mid-size 150 ml (~5 fl oz) yellow printed disposable paper cup widely used across retail counters, water dispensers, functions, and everyday hospitality service.',
    useCases: [
      'Daily water & beverage dispensers',
      'Family gatherings & social functions',
      'General retail & distributor stock',
    ],
    spec: 'Yellow Print',
    finish: 'Bright yellow graphic exterior finish',
    packagingNote:
      'Available in regular wholesale lots for local Gorakhpur and Eastern Uttar Pradesh distributors.',
    seoTitle: '150 ml Beverage Paper Cup, Gorakhpur',
    seoDescription:
      'Order 150 ml (5 oz) disposable paper cups in bulk from Laalji Associates, Gorakhpur for water dispensers, functions and retail.',
    img: '/images/products/150ml-beverage-paper-cup.webp',
    alt: '150 ml yellow printed disposable beverage paper cup by Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 150 ml Beverage Paper Cups.',
  },
  {
    id: 'cup-210ml',
    slug: '210ml-catering-paper-cup',
    size: '210 ml',
    ozApprox: '~7 oz',
    name: '210 ml Catering Paper Cup',
    desc: '210 ml orange floral-printed paper cup for catering, restaurants, receptions, and events.',
    detailedDesc:
      'A generous 210 ml (~7 fl oz) orange floral-printed disposable paper glass suited to marriage halls, outdoor caterers, restaurants, dining halls, and bulk event service.',
    useCases: [
      'Marriage halls & outdoor catering events',
      'Restaurants & buffet beverage stations',
      'Wholesale event supply stockists',
    ],
    spec: 'Catering & Events',
    finish: 'Vibrant orange floral design suited for event dining',
    packagingNote:
      'Packed in high-volume catering sleeves for easy stacking and counter replenishment.',
    seoTitle: '210 ml Catering Paper Cup, Gorakhpur',
    seoDescription:
      'Bulk 210 ml (7 oz) catering paper cups in Gorakhpur for marriage halls, caterers, restaurants and events from Laalji Associates.',
    img: '/images/products/210ml-catering-paper-cup.webp',
    alt: '210 ml orange floral printed catering paper cup by Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 210 ml Catering Paper Cups.',
  },
  {
    id: 'cup-250ml',
    slug: '250ml-cold-drink-juice-paper-cup',
    size: '250 ml',
    ozApprox: '~8.5 oz',
    name: '250 ml Cold Drink & Juice Paper Cup',
    desc: '250 ml tall geometric-printed paper cup for cold drinks, fresh juices, shakes, and lassi.',
    detailedDesc:
      'Our largest 250 ml (~8.5 fl oz) tall geometric-printed disposable paper glass tailored for chilled soft drinks, fresh fruit juices, buttermilk, lassi, and high-footfall counters.',
    useCases: [
      'Cold soft drinks & fresh fruit juice corners',
      'Lassi, shakes & summer beverage stalls',
      'Festivals, fairs & high-footfall counters',
    ],
    spec: 'Cold Beverages',
    finish: 'Tall geometric cold-drink pattern design',
    packagingNote:
      'Supplied in heavy-duty nested stacks inside cartons for juice bars and bulk wholesalers.',
    seoTitle: '250 ml Cold Drink Paper Cup, Gorakhpur',
    seoDescription:
      'Wholesale 250 ml (8.5 oz) cold drink and juice paper cups in Gorakhpur for lassi, shakes & stalls from Laalji Associates.',
    img: '/images/products/250ml-cold-drink-juice-paper-cup.webp',
    alt: '250 ml tall geometric printed cold drink and juice paper cup by Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 250 ml Cold Drink & Juice Paper Cups.',
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((item) => item.slug === slug) || null;
}

/**
 * Optimized WebP visuals of the manufacturing setup and cup range.
 */
export const FACILITY_MEDIA = {
  aboutHero: {
    src: '/images/facility/01-hero-factory-with-cup-range.webp',
    width: 1400,
    height: 700,
    alt: 'Wide view of paper cup manufacturing equipment alongside six cup capacities',
  },
  wideFloor: {
    src: '/images/facility/02-wide-factory-floor.webp',
    width: 1400,
    height: 787,
    alt: 'Wide factory floor showing paper cup production machinery',
  },
  paperRollFeed: {
    src: '/images/facility/03-paper-roll-feeding-machine.webp',
    width: 1400,
    height: 787,
    alt: 'Paper roll feeding into a paper cup forming machine',
  },
  conveyorLine: {
    src: '/images/facility/04-cup-conveyor-production-line.webp',
    width: 1400,
    height: 787,
    alt: 'Formed white paper cups moving along a production conveyor',
  },
  stackedCups: {
    src: '/images/facility/05-stacked-white-paper-cups.webp',
    width: 1400,
    height: 787,
    alt: 'Stacked white paper cups arranged after forming for inspection and packing',
  },
  packingCartons: {
    src: '/images/facility/06-cup-packing-and-cartons.webp',
    width: 1400,
    height: 787,
    alt: 'Paper cup stacks alongside corrugated packing cartons',
  },
  wideProductionLine: {
    src: '/images/facility/07-production-line-wide-view.webp',
    width: 1400,
    height: 787,
    alt: 'Wide angle of parallel paper cup production lines',
  },
  productRangeStudio: {
    src: '/images/facility/08-product-range-studio.webp',
    width: 1024,
    height: 576,
    alt: 'Graduated disposable paper cup capacities from 50 ml to 250 ml',
  },
  cupFormingMachine: {
    src: '/images/facility/paper-cup-forming-machine.webp',
    width: 640,
    height: 640,
    alt: 'Automated paper cup forming machine feeding paper roll',
  },
  cupConveyorLine: {
    src: '/images/facility/cup-conveyor-stacking-line.webp',
    width: 640,
    height: 640,
    alt: 'Conveyor and stacking line for formed paper cups',
  },
  assortedPrintedCups: {
    src: '/images/facility/assorted-printed-paper-cups.webp',
    width: 640,
    height: 640,
    alt: 'Assorted printed paper cups manufactured at Laalji Associates',
  },
  stackedTeaCups: {
    src: '/images/facility/stacked-tea-paper-cups.webp',
    width: 640,
    height: 640,
    alt: 'Stacked finished red tea paper cups',
  },
  facilitySignboard: {
    src: '/images/facility/gorakhpur-facility-signboard.webp',
    width: 638,
    height: 532,
    alt: 'Laalji Associates factory signboard in Rajendra Nagar, Gorakhpur',
  },
};

export const B2B_FAQS = [
  {
    question: 'What paper cup sizes does Laalji Associates manufacture?',
    answer:
      'We manufacture six standard disposable paper cup and glass capacities: 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml to serve espresso counters, tea stalls, cafes, events, and juice corners.',
  },
  {
    question: 'How do wholesale buyers request current cup pricing?',
    answer:
      'Because unit pricing depends on capacity selection, paper requirement, and order volume, share your required cup size and approximate quantity via our Contact page, +91 9120222909, or WhatsApp for a direct quotation.',
  },
  {
    question: 'Do you support custom printed cups or bulk wholesale runs?',
    answer:
      'Yes. Alongside ready standard prints, we handle wholesale volume supply and custom printed cup enquiries for restaurants, caterers, and regional distributors.',
  },
  {
    question: 'Where is the Laalji Associates manufacturing facility located?',
    answer:
      'Our unit is located at Dwarikapuri Colony, Rajendra Nagar, Gorakhnath Road, Gorakhpur, Uttar Pradesh 273015, open Monday through Saturday from 8:00 AM to 7:00 PM.',
  },
];

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I would like to enquire about your disposable paper cup manufacturing and wholesale supply.'
);

export const BULK_QUOTE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I would like to request a bulk quotation for disposable paper cups.'
);

export const CUSTOM_QUOTE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I would like to discuss wholesale quantities, custom cup sizes, or custom printed paper cups.'
);
