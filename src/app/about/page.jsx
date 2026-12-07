import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Coffee,
  CupSoda,
  MapPin,
  Package,
  Store,
  Users,
  Utensils,
} from 'lucide-react';
import InnerPageLayout from '@/components/InnerPageLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import StructuredData from '@/components/StructuredData';
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  ILLUSTRATIVE_ASSETS,
  PRODUCTS,
  SITE_URL,
} from '@/data/catalog';

export const metadata = {
  title: {
    absolute: 'About Laalji Associates | Paper Cup Manufacturer in Gorakhpur',
  },
  description:
    'Learn about Laalji Associates, a paper cup and disposable paper glass manufacturer based in Gorakhpur, Uttar Pradesh, supplying multiple cup sizes for business and wholesale requirements.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}/about`,
    siteName: BUSINESS_NAME,
    title: 'About Laalji Associates | Paper Cup Manufacturer in Gorakhpur',
    description:
      'Paper cup and disposable paper glass manufacturer in Rajendra Nagar, Gorakhpur, Uttar Pradesh, supplying 50 ml to 250 ml cup capacities for wholesale and commercial buyers.',
    images: [
      {
        url: ILLUSTRATIVE_ASSETS.aboutHero.src,
        width: ILLUSTRATIVE_ASSETS.aboutHero.width,
        height: ILLUSTRATIVE_ASSETS.aboutHero.height,
        alt: ILLUSTRATIVE_ASSETS.aboutHero.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Laalji Associates | Paper Cup Manufacturer in Gorakhpur',
    description:
      'Discover Laalji Associates in Gorakhpur — manufacturing disposable paper cups from 50 ml to 250 ml for wholesale buyers.',
    images: [ILLUSTRATIVE_ASSETS.aboutHero.src],
  },
};

const BUYER_CATEGORIES = [
  {
    icon: Store,
    title: 'Retailers & Wholesale Shops',
    desc: 'Local traders and packaging stockists sourcing standard disposable cup sizes for everyday counter sales.',
  },
  {
    icon: Coffee,
    title: 'Tea Stalls & Chai Counters',
    desc: 'Compact 80 ml and 100 ml serving capacities suited to daily hot tea and chai service.',
  },
  {
    icon: CupSoda,
    title: 'Coffee & Beverage Businesses',
    desc: 'Cafés, beverage kiosks, and juice counters serving small coffee portions through 250 ml cold drinks.',
  },
  {
    icon: Utensils,
    title: 'Caterers & Event Organizers',
    desc: 'Medium and large capacities (150 ml, 210 ml, and 250 ml) for receptions, functions, and meal service.',
  },
  {
    icon: Package,
    title: 'Distributors & Bulk Buyers',
    desc: 'Regional wholesale buyers seeking direct quotation support across six core cup sizes.',
  },
  {
    icon: Building2,
    title: 'Institutions & Offices',
    desc: 'Workplaces, canteens, and hospitality teams needing reliable disposable beverage cups.',
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', url: CANONICAL_HOME_URL },
    { name: 'About', url: `${SITE_URL}/about` },
  ];

  return (
    <>
      <StructuredData
        pageType="AboutPage"
        pageUrl={`${SITE_URL}/about`}
        pageId={`${SITE_URL}/about#webpage`}
        pageName="About Laalji Associates | Paper Cup Manufacturer in Gorakhpur"
        pageDescription="Learn about Laalji Associates, a paper cup and disposable paper glass manufacturer based in Gorakhpur, Uttar Pradesh."
        breadcrumbs={breadcrumbs}
      />
      <InnerPageLayout>
        {/* Hero & Introduction */}
        <section className="py-12 sm:py-16 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'About' }]} />

            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
              <div className="w-full lg:w-1/2 min-w-0">
                <p className="font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-3">
                  Company Profile
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[var(--text-primary)] leading-[1.12] mb-5">
                  About Laalji Associates – Paper Cup Manufacturing in Gorakhpur
                </h1>
                <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
                  Laalji Associates is a paper cup and disposable paper glass
                  manufacturer and wholesale supplier located at Rajendra Nagar,
                  Gorakhpur, Uttar Pradesh, India, serving commercial buyers with
                  six standardized cup capacities.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-2 bg-[var(--accent-soft)] text-[var(--accent)] font-semibold px-3.5 py-2 rounded-xl border border-[var(--border)]">
                    <MapPin size={15} className="shrink-0" />
                    <span>Gorakhpur, Uttar Pradesh, India</span>
                  </span>
                </div>
              </div>

              <div className="w-full lg:w-1/2 min-w-0">
                <figure className="rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--catalogue-bg)] shadow-[var(--shadow-card)]">
                  <Image
                    src={ILLUSTRATIVE_ASSETS.aboutHero.src}
                    alt={ILLUSTRATIVE_ASSETS.aboutHero.alt}
                    width={ILLUSTRATIVE_ASSETS.aboutHero.width}
                    height={ILLUSTRATIVE_ASSETS.aboutHero.height}
                    priority
                    sizes="(max-width: 1024px) 94vw, 48vw"
                    className="w-full h-auto object-cover"
                  />
                  <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)] bg-[var(--surface)] border-t border-[var(--border)]">
                    {ILLUSTRATIVE_ASSETS.aboutHero.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Our Company */}
        <section className="py-14 sm:py-20 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
              <div className="w-full lg:w-7/12 min-w-0">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-5">
                  Our Company &amp; Wholesale Focus
                </h2>
                <div className="space-y-4 text-base text-[var(--text-secondary)] leading-relaxed">
                  <p>
                    Operating from{' '}
                    <strong className="text-[var(--text-primary)] font-semibold">
                      {BUSINESS_ADDRESS.streetAddress},{' '}
                      {BUSINESS_ADDRESS.addressLocality},{' '}
                      {BUSINESS_ADDRESS.addressRegion}{' '}
                      {BUSINESS_ADDRESS.postalCode}
                    </strong>
                    , Laalji Associates focuses on manufacturing disposable paper
                    cups and paper glasses for everyday beverage and food-service
                    requirements.
                  </p>
                  <p>
                    As a dedicated paper cup wholesale supplier in Gorakhpur, we
                    structure our catalogue around six practical capacities—50 ml,
                    80 ml, 100 ml, 150 ml, 210 ml, and 250 ml—to match common
                    commercial serving portions across tea, chai, coffee, juice,
                    cold drinks, and catering setups.
                  </p>
                  <p>
                    Whether a buyer operates a busy tea stall requiring compact
                    80 ml chai cups, a coffee counter looking for 100 ml paper
                    glasses, or an event catering team sourcing 210 ml and 250 ml
                    cups for large beverage service, our goal is straightforward:
                    provide clear sizing options and responsive quotation support
                    directly from our Rajendra Nagar facility.
                  </p>
                  <p>
                    All orders and bulk pricing enquiries are handled directly by
                    our team via phone, email, or WhatsApp so buyers can confirm
                    current stock availability, suitable capacities, and bulk
                    terms before ordering.
                  </p>
                </div>
              </div>

              <div className="w-full lg:w-5/12 min-w-0">
                <div className="bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-7 border border-[var(--border)] shadow-[var(--shadow-card)]">
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">
                    Our Approach to Supply
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                    We operate as a direct manufacturing and wholesale supplier,
                    keeping product communication factual and buyer-focused:
                  </p>
                  <ul className="space-y-3 text-sm text-[var(--text-primary)] list-none p-0 m-0">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                      <span>
                        Clear separation of six standard capacities (50 ml to 250
                        ml) for different beverage needs.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                      <span>
                        Direct contact with our Gorakhpur desk for bulk
                        quotations without middlemen layers.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                      <span>
                        Transparent enquiry support during working hours (Monday
                        to Saturday, 8:00 AM – 7:00 PM).
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What We Manufacture */}
        <section className="py-14 sm:py-20 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-2">
                  Product Range
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                  What We Manufacture
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                <span>Explore Our Paper Cup Range</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.id}
                  href={`/products#${product.id}`}
                  className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)] min-w-0 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] rounded-2xl p-4 border border-[var(--border)] transition-colors flex items-center gap-4 group"
                >
                  <div className="relative w-16 h-16 rounded-xl bg-white border border-[var(--border)] shrink-0 p-1.5">
                    <Image
                      src={product.img}
                      alt={product.alt}
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block font-mono text-xs font-bold text-[var(--accent)] mb-0.5">
                      {product.size}
                    </span>
                    <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {product.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Who We Serve */}
        <section className="py-14 sm:py-20 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <div className="inline-flex items-center gap-2 font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-2">
                <Users size={14} />
                <span>Applications</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-3">
                Who We Serve
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Our cup capacities are designed to match the everyday serving
                needs of these commercial and wholesale buyer groups:
              </p>
            </div>

            <div className="flex flex-wrap gap-5 mb-12">
              {BUYER_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.title}
                    className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] min-w-0 bg-[var(--surface)] rounded-[var(--radius-card)] p-6 border border-[var(--border)] shadow-[var(--shadow-card)]"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mb-4">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Supporting Illustrative Manufacturing Visuals */}
            <div className="flex flex-col md:flex-row gap-6">
              <figure className="w-full md:w-1/2 min-w-0 rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                <Image
                  src={ILLUSTRATIVE_ASSETS.paperRollFeed.src}
                  alt={ILLUSTRATIVE_ASSETS.paperRollFeed.alt}
                  width={ILLUSTRATIVE_ASSETS.paperRollFeed.width}
                  height={ILLUSTRATIVE_ASSETS.paperRollFeed.height}
                  sizes="(max-width: 768px) 94vw, 48vw"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)] border-t border-[var(--border)]">
                  {ILLUSTRATIVE_ASSETS.paperRollFeed.caption}
                </figcaption>
              </figure>
              <figure className="w-full md:w-1/2 min-w-0 rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                <Image
                  src={ILLUSTRATIVE_ASSETS.stackedCups.src}
                  alt={ILLUSTRATIVE_ASSETS.stackedCups.alt}
                  width={ILLUSTRATIVE_ASSETS.stackedCups.width}
                  height={ILLUSTRATIVE_ASSETS.stackedCups.height}
                  sizes="(max-width: 768px) 94vw, 48vw"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)] border-t border-[var(--border)]">
                  {ILLUSTRATIVE_ASSETS.stackedCups.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Related Links CTA */}
        <section className="py-12 sm:py-16 bg-[var(--surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                Continue Exploring Laalji Associates
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Review individual cup capacities, browse our manufacturing overview,
                or send a bulk quotation enquiry.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <span>Explore Our Paper Cup Range</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/facility"
                className="inline-flex items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <span>See Our Manufacturing Facility</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <span>Contact Laalji Associates</span>
              </Link>
            </div>
          </div>
        </section>
      </InnerPageLayout>
    </>
  );
}
