export const SITE_URL = 'https://laalji.in';
export const WHATSAPP_NUMBER = '919120222909';
export const PHONE_DISPLAY = '+91 9120222909';
export const PHONE_RAW = '9120222909';
export const EMAIL_ADDRESS = 'laaljigkp@gmail.com';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS = [
  {
    id: '50ml',
    size: '50 ml',
    name: '50 ml Espresso & Tasting Paper Cup',
    desc: 'Small plain white cups for espresso, tasting, or medicine dispensing.',
    tag: 'Tasting Size',
    spec: 'Plain White • Compact Rim',
    img: '/small_white_50ml_cup_1773857513050.png',
    isTop: false,
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk pricing and availability for 50 ml Paper Cups (Plain White).',
  },
  {
    id: '80ml',
    size: '80 ml',
    name: '80 ml Tea / Chai Paper Cup',
    desc: 'Our #1 bestseller — the perfect chai cup used by millions of tea stalls every single day.',
    tag: 'Best Seller',
    spec: 'Flagship Chai Cup • Food Grade',
    img: '/red_nascafe_80ml_cup_1773857446851.png',
    isTop: true,
    whatsappMessage:
      'Hello Laalji Associates, I want to order 80 ml Tea / Chai Paper Cups (Highest Selling). Please share wholesale rates and MOQ.',
  },
  {
    id: '100ml',
    size: '100 ml',
    name: '100 ml Coffee Paper Glass',
    desc: 'Elegant coffee glass with attractive prints — ideal for cafés and offices.',
    tag: 'Coffee Special',
    spec: 'Printed Wrap • Café & Office',
    img: '/brown_coffee_100ml_glass_1773857464016.png',
    isTop: false,
    whatsappMessage:
      'Hello Laalji Associates, I would like wholesale rates for 100 ml Coffee Paper Glasses.',
  },
  {
    id: '150ml',
    size: '150 ml',
    name: '150 ml Beverage Paper Cup',
    desc: 'Bright yellow cups for a cheerful serving — popular at events.',
    tag: 'Sweet Day',
    spec: 'High-Visibility Print • Events',
    img: '/yellow_sweetday_150ml_cup_1773857479143.png',
    isTop: false,
    whatsappMessage:
      'Hello Laalji Associates, I am interested in bulk ordering 150 ml Paper Cups (Sweet Day). Please share pricing.',
  },
  {
    id: '210ml',
    size: '210 ml',
    name: '210 ml Catering Paper Cup',
    desc: 'Intricate floral designs for premium events, restaurants and catering.',
    tag: 'Sweetest Day',
    spec: 'Floral Series • Catering & Hotels',
    img: '/orange_sweetestday_210ml_cup_1773857496524.png',
    isTop: false,
    whatsappMessage:
      'Hello Laalji Associates, please share bulk quotes for 210 ml Catering Paper Cups (Sweetest Day).',
  },
  {
    id: '250ml',
    size: '250 ml',
    name: '250 ml Cold Drink & Juice Paper Cup',
    desc: 'Large cups perfect for juices, cold drinks and large beverages.',
    tag: 'Juice & More',
    spec: 'Heavy GSM • Cold Beverages',
    img: '/large_colddrink_250ml_cup_1773857535354.png',
    isTop: false,
    whatsappMessage:
      'Hello Laalji Associates, I would like to enquire about bulk orders for 250 ml Cold Drink & Juice Paper Cups.',
  },
];

export const BULK_QUOTE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I would like a bulk wholesale quote for disposable paper cups.'
);

export const CUSTOM_QUOTE_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I want to enquire about custom paper cup sizes and brand logo printing for a bulk order.'
);

export const GENERAL_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Laalji Associates, I am visiting laalji.in and would like to enquire about your paper cups.'
);
