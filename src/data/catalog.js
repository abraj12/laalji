export const SITE_URL = 'https://laalji.in';
export const CANONICAL_HOME_URL = 'https://laalji.in/';
export const BUSINESS_NAME = 'Laalji Associates';
export const WHATSAPP_NUMBER = '919120222909';
export const PHONE_DISPLAY = '+91 9120222909';
export const PHONE_HREF = 'tel:+919120222909';
export const EMAIL_ADDRESS = 'laaljigkp@gmail.com';
export const EMAIL_HREF = 'mailto:laaljigkp@gmail.com';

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
 * Single source of truth for the visible wholesale paper cup catalogue
 * and matching CollectionPage / ItemList JSON-LD entries.
 * Commercial pricing/review fields remain intentionally omitted unless
 * genuinely verified public values are supplied.
 */
export const PRODUCTS = [
  {
    id: 'cup-50ml',
    size: '50 ml',
    name: '50 ml Espresso & Tasting Paper Cup',
    desc: '50 ml plain white paper cup for espresso, tasting, and other small servings.',
    spec: 'Plain White',
    img: '/small_white_50ml_cup_1773857513050.png',
    alt: '50 ml plain white disposable paper cup from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to request a wholesale quote for 50 ml Espresso & Tasting Paper Cups.',
  },
  {
    id: 'cup-80ml',
    size: '80 ml',
    name: '80 ml Tea / Chai Paper Cup',
    desc: '80 ml printed red paper cup suitable for tea and chai servings.',
    spec: 'Chai & Tea',
    img: '/red_nascafe_80ml_cup_1773857446851.png',
    alt: '80 ml printed red tea and chai paper cup from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to request a wholesale quote for 80 ml Tea / Chai Paper Cups.',
  },
  {
    id: 'cup-100ml',
    size: '100 ml',
    name: '100 ml Coffee Paper Glass',
    desc: '100 ml patterned paper glass for coffee and other small beverage servings.',
    spec: 'Coffee Print',
    img: '/brown_coffee_100ml_glass_1773857464016.png',
    alt: '100 ml brown botanical-printed coffee paper glass from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to request a wholesale quote for 100 ml Coffee Paper Glasses.',
  },
  {
    id: 'cup-150ml',
    size: '150 ml',
    name: '150 ml Beverage Paper Cup',
    desc: '150 ml yellow printed paper cup for everyday beverage service.',
    spec: 'Yellow Print',
    img: '/yellow_sweetday_150ml_cup_1773857479143.png',
    alt: '150 ml yellow Sweet Day printed beverage paper cup from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to request a wholesale quote for 150 ml Beverage Paper Cups.',
  },
  {
    id: 'cup-210ml',
    size: '210 ml',
    name: '210 ml Catering Paper Cup',
    desc: '210 ml orange floral-printed paper cup for catering, restaurants, events, and beverage service.',
    spec: 'Catering & Events',
    img: '/orange_sweetestday_210ml_cup_1773857496524.png',
    alt: '210 ml orange floral Sweetest Day catering paper cups from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to request a wholesale quote for 210 ml Catering Paper Cups.',
  },
  {
    id: 'cup-250ml',
    size: '250 ml',
    name: '250 ml Cold Drink & Juice Paper Cup',
    desc: '250 ml tall geometric-printed paper cup for cold drinks, juices, and other large beverage servings.',
    spec: 'Cold Beverages',
    img: '/large_colddrink_250ml_cup_1773857535354.png',
    alt: '250 ml tall geometric-printed cold drink and juice paper cup from Laalji Associates',
    whatsappMessage:
      'Hello Laalji Associates, I would like to request a wholesale quote for 250 ml Cold Drink & Juice Paper Cups.',
  },
];

export const BULK_QUOTE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I would like to request a bulk wholesale quote for disposable paper cups.'
);

export const CUSTOM_QUOTE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I would like to enquire about custom paper cup sizes or branded printing for bulk orders.'
);

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I am visiting laalji.in and would like to enquire about your disposable paper cups.'
);
