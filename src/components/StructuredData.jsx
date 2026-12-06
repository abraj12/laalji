import {
  BUSINESS_ADDRESS,
  BUSINESS_GEO,
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  PRODUCTS,
  SITE_URL,
  WORKING_HOURS,
} from '@/data/catalog';

export default function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: CANONICAL_HOME_URL,
        name: BUSINESS_NAME,
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#organization`,
        name: BUSINESS_NAME,
        url: CANONICAL_HOME_URL,
        image: `${SITE_URL}/factory_hero_bg.png`,
        description:
          'Paper cup and disposable paper glass manufacturing factory in Rajendra Nagar, Gorakhpur, Uttar Pradesh, supplying 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml paper cups for wholesale and bulk orders.',
        telephone: PHONE_DISPLAY,
        email: EMAIL_ADDRESS,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS_ADDRESS.streetAddress,
          addressLocality: BUSINESS_ADDRESS.addressLocality,
          addressRegion: BUSINESS_ADDRESS.addressRegion,
          postalCode: BUSINESS_ADDRESS.postalCode,
          addressCountry: BUSINESS_ADDRESS.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS_GEO.latitude,
          longitude: BUSINESS_GEO.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: WORKING_HOURS.days,
            opens: WORKING_HOURS.opens,
            closes: WORKING_HOURS.closes,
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
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/#catalogue`,
        url: CANONICAL_HOME_URL,
        name: 'Paper Cups and Disposable Paper Glasses — Laalji Associates',
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        about: {
          '@id': `${SITE_URL}/#organization`,
        },
        mainEntity: {
          '@id': `${SITE_URL}/#product-list`,
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#product-list`,
        name: 'Paper Cup Catalogue',
        itemListElement: PRODUCTS.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Thing',
            name: product.name,
            description: product.desc,
            image: `${SITE_URL}${product.img}`,
            url: `${CANONICAL_HOME_URL}#${product.id}`,
          },
        })),
      },
    ],
  };

  const serialized = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
