import {
  B2B_FAQS,
  BUSINESS_ADDRESS,
  BUSINESS_GEO,
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  DIRECTIONS_URL,
  EMAIL_ADDRESS,
  OG_IMAGES,
  PHONE_DISPLAY,
  PRODUCTS,
  SERVICE_AREAS,
  SITE_URL,
  WORKING_HOURS,
} from '@/data/catalog';

export default function StructuredData({
  pageType = 'CollectionPage',
  pageUrl = CANONICAL_HOME_URL,
  pageId = `${SITE_URL}/#catalogue`,
  pageName = 'Laalji Associates — Paper Cups and Disposable Paper Glasses',
  pageDescription = 'Disposable paper cup and paper glass manufacturer in Rajendra Nagar, Gorakhpur, Uttar Pradesh.',
  breadcrumbs = null,
  includeItemList = false,
  itemUrlMode = 'productPage',
  includeFaq = false,
  productEntity = null,
}) {
  const graph = [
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
      '@type': ['LocalBusiness', 'Organization'],
      '@id': `${SITE_URL}/#organization`,
      name: BUSINESS_NAME,
      url: CANONICAL_HOME_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon-512x512.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE_URL}${OG_IMAGES.home.url}`,
      description:
        'Paper cup and disposable paper glass manufacturing factory in Rajendra Nagar, Gorakhpur, Uttar Pradesh, supplying 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml paper cups for wholesale and bulk orders.',
      telephone: PHONE_DISPLAY,
      email: EMAIL_ADDRESS,
      hasMap: DIRECTIONS_URL,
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
      areaServed: SERVICE_AREAS.map((area) => ({
        '@type': area === 'Uttar Pradesh' ? 'State' : 'City',
        name: area,
      })),
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: PHONE_DISPLAY,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    },
    {
      '@type': pageType,
      '@id': pageId,
      url: pageUrl,
      name: pageName,
      description: pageDescription,
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      about: {
        '@id': `${SITE_URL}/#organization`,
      },
      ...(includeItemList
        ? {
            mainEntity: {
              '@id': `${SITE_URL}/#product-list`,
            },
          }
        : {}),
      ...(productEntity
        ? {
            mainEntity: {
              '@type': 'Thing',
              name: productEntity.name,
              description: productEntity.detailedDesc,
              image: `${SITE_URL}${productEntity.img}`,
              url: pageUrl,
            },
          }
        : {}),
      ...(breadcrumbs
        ? {
            breadcrumb: {
              '@id': `${pageUrl}#breadcrumb`,
            },
          }
        : {}),
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  if (includeItemList) {
    graph.push({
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
          url:
            itemUrlMode === 'productPage'
              ? `${SITE_URL}/products/${product.slug}`
              : `${CANONICAL_HOME_URL}#${product.id}`,
        },
      })),
    });
  }

  if (includeFaq) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: B2B_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const serialized = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  }).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
