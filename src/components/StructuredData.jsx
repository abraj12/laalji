import {
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  PRODUCTS,
  SITE_URL,
} from '@/data/catalog';

export default function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#organization`,
        name: 'LAA LJI Associates',
        alternateName: 'Laalji Associates',
        url: SITE_URL,
        logo: `${SITE_URL}/factory_hero_bg.png`,
        image: `${SITE_URL}/factory_hero_bg.png`,
        description:
          'Paper cup and disposable paper glass manufacturing factory in Rajendra Nagar, Gorakhpur, Uttar Pradesh. Bulk wholesale supply of 50ml, 80ml chai cups, 100ml coffee glasses, 150ml, 210ml, and 250ml paper cups.',
        telephone: PHONE_DISPLAY,
        email: EMAIL_ADDRESS,
        priceRange: '₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Dwarikapuri Colony, Rajendra Nagar, Gorakhnath Road',
          addressLocality: 'Gorakhpur',
          addressRegion: 'Uttar Pradesh',
          postalCode: '273015',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 26.7578,
          longitude: 83.3768222,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '08:00',
            closes: '19:00',
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'Gorakhpur' },
          { '@type': 'State', name: 'Uttar Pradesh' },
          { '@type': 'Country', name: 'India' },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: PHONE_DISPLAY,
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Laalji Associates',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#products`,
        name: 'Disposable Paper Cup Sizes Manufactured by Laalji Associates',
        itemListElement: PRODUCTS.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: product.name,
            description: product.desc,
            image: `${SITE_URL}${product.img}`,
            brand: {
              '@type': 'Brand',
              name: 'Laalji Associates',
            },
            manufacturer: {
              '@id': `${SITE_URL}/#organization`,
            },
            category: 'Disposable Paper Cups',
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
