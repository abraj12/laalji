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

/**
 * Single source of truth for the six disposable paper cup capacities.
 * Real existing product image assets are preserved without substitution.
 */
export const PRODUCTS = [
  {
    id: 'cup-50ml',
    size: '50 ml',
    name: '50 ml Espresso & Tasting Paper Cup',
    desc: '50 ml plain white paper cup for espresso, tasting portions, and other small servings.',
    detailedDesc:
      'A compact 50 ml plain white paper cup designed for small tasting samples, espresso servings, and compact portion requirements.',
    useCases: ['Espresso & sample shots', 'Tasting counters & events'],
    spec: 'Plain White',
    img: '/small_white_50ml_cup_1773857513050.png',
    alt: '50 ml plain white disposable paper cup from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 50 ml Espresso & Tasting Paper Cups.',
  },
  {
    id: 'cup-80ml',
    size: '80 ml',
    name: '80 ml Tea / Chai Paper Cup',
    desc: '80 ml printed red paper cup suitable for tea, chai, and other small beverage servings.',
    detailedDesc:
      'A compact 80 ml red printed paper cup suited to everyday tea and chai service across tea stalls, offices, kiosks, and canteens.',
    useCases: ['Tea stalls & chai counters', 'Offices & daily catering'],
    spec: 'Chai & Tea',
    img: '/red_nascafe_80ml_cup_1773857446851.png',
    alt: '80 ml printed red tea and chai paper cup from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 80 ml Tea / Chai Paper Cups.',
  },
  {
    id: 'cup-100ml',
    size: '100 ml',
    name: '100 ml Coffee Paper Glass',
    desc: '100 ml patterned paper glass for coffee and other measured beverage servings.',
    detailedDesc:
      'A 100 ml patterned paper glass suited to brewed coffee, tea, and measured beverage portions in cafés, workplaces, and events.',
    useCases: ['Coffee & café counters', 'Office hospitality'],
    spec: 'Coffee Print',
    img: '/brown_coffee_100ml_glass_1773857464016.png',
    alt: '100 ml brown botanical-printed coffee paper glass from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 100 ml Coffee Paper Glasses.',
  },
  {
    id: 'cup-150ml',
    size: '150 ml',
    name: '150 ml Beverage Paper Cup',
    desc: '150 ml yellow printed paper cup for everyday beverage and event service.',
    detailedDesc:
      'A medium-capacity 150 ml yellow printed paper cup suitable for general beverage service, gatherings, and event counters.',
    useCases: ['Beverage & water service', 'Functions & events'],
    spec: 'Yellow Print',
    img: '/yellow_sweetday_150ml_cup_1773857479143.png',
    alt: '150 ml yellow Sweet Day printed beverage paper cup from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 150 ml Beverage Paper Cups.',
  },
  {
    id: 'cup-210ml',
    size: '210 ml',
    name: '210 ml Catering Paper Cup',
    desc: '210 ml orange floral-printed paper cup for catering, restaurants, events, and beverage service.',
    detailedDesc:
      'A larger 210 ml orange floral-printed paper cup commonly selected for catering menus, restaurants, receptions, and larger beverage servings.',
    useCases: ['Catering & banquets', 'Restaurants & bulk supply'],
    spec: 'Catering & Events',
    img: '/orange_sweetestday_210ml_cup_1773857496524.png',
    alt: '210 ml orange floral Sweetest Day catering paper cups from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 210 ml Catering Paper Cups.',
  },
  {
    id: 'cup-250ml',
    size: '250 ml',
    name: '250 ml Cold Drink & Juice Paper Cup',
    desc: '250 ml tall geometric-printed paper cup for cold drinks, juices, and other large beverage servings.',
    detailedDesc:
      'Our largest standard capacity at 250 ml with a geometric cold-drink design, suited to juices, cold beverages, shakes, and high-volume event counters.',
    useCases: ['Cold drinks & fresh juices', 'Beverage stalls & events'],
    spec: 'Cold Beverages',
    img: '/large_colddrink_250ml_cup_1773857535354.png',
    alt: '250 ml tall geometric-printed cold drink and juice paper cup from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk wholesale quotations for 250 ml Cold Drink & Juice Paper Cups.',
  },
];

/**
 * Optimized WebP derivatives of the supplied illustrative asset pack.
 * Described strictly as illustrative visuals rather than documentary photographs.
 */
export const ILLUSTRATIVE_ASSETS = {
  aboutHero: {
    src: '/images/illustrative/01-hero-factory-with-cup-range.webp',
    width: 1400,
    height: 700,
    alt: 'Illustrative wide view of paper cup manufacturing equipment alongside six cup capacities',
    caption: 'Illustrative overview of paper cup sizing range and production setup',
  },
  wideFloor: {
    src: '/images/illustrative/02-wide-factory-floor.webp',
    width: 1400,
    height: 787,
    alt: 'Illustrative wide factory floor showing paper cup production machinery',
    caption: 'Illustrative wide factory floor view of cup forming equipment',
  },
  paperRollFeed: {
    src: '/images/illustrative/03-paper-roll-feeding-machine.webp',
    width: 1400,
    height: 787,
    alt: 'Illustrative view of paper roll feeding into a paper cup forming machine',
    caption: 'Illustrative view of paper roll feeding equipment',
  },
  conveyorLine: {
    src: '/images/illustrative/04-cup-conveyor-production-line.webp',
    width: 1400,
    height: 787,
    alt: 'Illustrative view of formed white paper cups moving along a production conveyor',
    caption: 'Illustrative cup forming and conveyor transfer line',
  },
  stackedCups: {
    src: '/images/illustrative/05-stacked-white-paper-cups.webp',
    width: 1400,
    height: 787,
    alt: 'Illustrative view of stacked white paper cups ready for inspection and packing',
    caption: 'Illustrative stacked white paper cups arranged after forming',
  },
  packingCartons: {
    src: '/images/illustrative/06-cup-packing-and-cartons.webp',
    width: 1400,
    height: 787,
    alt: 'Illustrative view of paper cup stacks alongside corrugated packing cartons',
    caption: 'Illustrative bulk packing and carton preparation area',
  },
  wideProductionLine: {
    src: '/images/illustrative/07-production-line-wide-view.webp',
    width: 1400,
    height: 787,
    alt: 'Illustrative wide angle of parallel paper cup production lines',
    caption: 'Illustrative multi-line paper cup manufacturing layout',
  },
  productRangeStudio: {
    src: '/images/illustrative/08-product-range-studio.webp',
    width: 1024,
    height: 576,
    alt: 'Illustrative studio lineup showing six graduated disposable paper cup capacities from 50 ml to 250 ml',
    caption: 'Illustrative 50 ml to 250 ml cup capacity progression',
  },
};

export const BULK_QUOTE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I would like to request a bulk wholesale quote for disposable paper cups.'
);

export const CUSTOM_QUOTE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I would like to enquire about bulk orders and available paper cup options.'
);

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I am visiting www.laalji.in and would like to enquire about your disposable paper cups.'
);
