import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Info,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import InnerPageLayout from '@/components/InnerPageLayout';
import PageHero from '@/components/PageHero';
import StructuredData from '@/components/StructuredData';
import FaqSection from '@/components/FaqSection';
import {
  B2B_FAQS,
  BULK_QUOTE_WHATSAPP_URL,
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  FACILITY_MEDIA,
  OG_IMAGES,
  PHONE_DISPLAY,
  PHONE_HREF,
  PRODUCTS,
  SITE_URL,
  buildWhatsAppUrl,
} from '@/data/catalog';

export const metadata = {
  title: {
    absolute: 'Disposable Paper Cups 50ml–250ml | Laalji Associates',
  },
  description:
    'Wholesale 50 ml, 80 ml, 100 ml, 150 ml, 210 ml & 250 ml paper cups from Laalji Associates, Gorakhpur for tea, coffee and catering.',
  alternates: {
    canonical: `${SITE_URL}/products`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}/products`,
    siteName: BUSINESS_NAME,
    title: 'Disposable Paper Cups 50ml–250ml | Laalji Associates',
    description:
      'Complete wholesale catalogue of 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml disposable paper cups from Laalji Associates, Gorakhpur.',
    images: [OG_IMAGES.products],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Disposable Paper Cups 50ml–250ml | Laalji Associates',
    description:
      'Explore all six disposable paper cup capacities (50 ml to 250 ml) for tea, coffee, beverages, and catering.',
    images: [OG_IMAGES.products.url],
  },
};

const SELECTION_GUIDE = [
  {
    size: '50 ml (~1.7 oz)',
    slug: '50ml-espresso-paper-cup',
    product: 'Espresso & Tasting Paper Cup',
    guidance: 'Espresso shots, beverage samples, small tasting portions',
  },
  {
    size: '80 ml (~2.7 oz)',
    slug: '80ml-tea-chai-paper-cup',
    product: 'Tea / Chai Paper Cup',
    guidance: 'Everyday tea and chai servings at stalls, offices, and kiosks',
  },
  {
    size: '100 ml (~3.4 oz)',
    slug: '100ml-coffee-paper-glass',
    product: 'Coffee Paper Glass',
    guidance: 'Measured coffee servings, café counters, office hospitality',
  },
  {
    size: '150 ml (~5 oz)',
    slug: '150ml-beverage-paper-cup',
    product: 'Beverage Paper Cup',
    guidance: 'Medium beverage portions, water service, casual gatherings',
  },
  {
    size: '210 ml (~7 oz)',
    slug: '210ml-catering-paper-cup',
    product: 'Catering Paper Cup',
    guidance: 'Larger catering servings, restaurants, functions, and events',
  },
  {
    size: '250 ml (~8.5 oz)',
    slug: '250ml-cold-drink-juice-paper-cup',
    product: 'Cold Drink & Juice Paper Cup',
    guidance: 'Large cold drinks, fresh juices, lassi, and tall beverage service',
  },
];

export default function ProductsPage() {
  const breadcrumbs = [
    { name: 'Home', url: CANONICAL_HOME_URL },
    { name: 'Products', url: `${SITE_URL}/products` },
  ];

  return (
    <>
      <StructuredData
        pageType="CollectionPage"
        pageUrl={`${SITE_URL}/products`}
        pageId={`${SITE_URL}/products#webpage`}
        pageName="Disposable Paper Cups 50ml–250ml | Laalji Associates"
        pageDescription="Complete paper cup range in 50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml sizes manufactured by Laalji Associates in Gorakhpur."
        breadcrumbs={breadcrumbs}
        includeItemList
        itemUrlMode="productPage"
        includeFaq
      />
      <InnerPageLayout>
        <PageHero
          breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Products' }]}
          title="Disposable Paper Cups for Tea, Coffee, Beverages and More"
          description="Six paper cup capacities from 50 ml to 250 ml manufactured in Rajendra Nagar, Gorakhpur for retail, hospitality, catering, and wholesale supply."
          heroImage={FACILITY_MEDIA.productRangeStudio}
        >
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors"
            >
              <span>Request Bulk Quotation</span>
              <ArrowRight size={16} />
            </Link>
            <a
              href={BULK_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/25 lg:bg-[var(--catalogue-bg)] lg:hover:bg-[var(--accent-soft)] lg:text-[var(--text-primary)] lg:border-[var(--border)] font-semibold px-5 py-3.5 rounded-xl text-sm transition-colors"
            >
              <MessageSquare
                size={16}
                className="text-emerald-300 lg:text-[var(--accent)]"
              />
              <span>WhatsApp Desk</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </PageHero>

        {/* Six Product Cards using Existing Real Product Images */}
        <section className="py-14 sm:py-20 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Available Paper Cup Sizes (50 ml – 250 ml)
              </h2>
            </div>

            <ul className="flex flex-wrap gap-6 list-none p-0 m-0">
              {PRODUCTS.map((product) => (
                <li
                  key={product.id}
                  className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] min-w-0 flex"
                >
                  <article
                    id={product.id}
                    className="w-full bg-[var(--surface)] rounded-[var(--radius-card)] p-6 flex flex-col justify-between border border-[var(--border)] shadow-[var(--shadow-card)] group scroll-mt-24"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-xs font-semibold">
                          {product.size} ({product.ozApprox})
                        </span>
                        <span className="text-xs font-medium text-[var(--text-secondary)]">
                          {product.spec}
                        </span>
                      </div>

                      <Link
                        href={`/products/${product.slug}`}
                        className="block w-full aspect-[4/3] overflow-hidden rounded-xl mb-5 bg-[var(--catalogue-bg)] border border-[var(--border)] flex items-center justify-center p-4"
                      >
                        <div className="relative w-full h-full">
                          <Image
                            src={product.img}
                            alt={product.alt}
                            fill
                            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 42vw, 26vw"
                            className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      </Link>

                      <h3 className="text-xl font-bold text-[var(--text-primary)] leading-snug mb-2.5">
                        <Link
                          href={`/products/${product.slug}`}
                          className="hover:text-[var(--accent)] transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                        {product.detailedDesc}
                      </p>

                      <ul className="space-y-1.5 mb-6 list-none p-0 m-0">
                        {product.useCases.map((uc) => (
                          <li
                            key={uc}
                            className="text-xs text-[var(--text-primary)] font-medium flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                            <span>{uc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[var(--border)] flex flex-col gap-2">
                      <a
                        href={buildWhatsAppUrl(product.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-colors"
                      >
                        <MessageSquare size={16} aria-hidden="true" />
                        <span>WhatsApp Quote ({product.size})</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={`/products/${product.slug}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
                        >
                          <span>Full Specs</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/contact?size=${encodeURIComponent(product.size)}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--catalogue-bg)] transition-colors"
                        >
                          <span>Enquiry Form</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Product Selection Guide */}
        <section className="py-14 sm:py-20 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Capacity Selection Guide
              </h2>
            </div>

            <div className="flex flex-col gap-3 mb-5">
              {SELECTION_GUIDE.map((row) => (
                <Link
                  key={row.size}
                  href={`/products/${row.slug}`}
                  className="bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] rounded-xl p-4 sm:px-6 border border-[var(--border)] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 transition-colors group"
                >
                  <span className="font-mono font-bold text-sm text-[var(--accent)] sm:w-36 shrink-0">
                    {row.size}
                  </span>
                  <span className="font-bold text-sm sm:text-base text-[var(--text-primary)] group-hover:text-[var(--accent)] sm:w-64 shrink-0 transition-colors">
                    {row.product}
                  </span>
                  <span className="text-sm text-[var(--text-secondary)] flex-1 min-w-0">
                    {row.guidance}
                  </span>
                </Link>
              ))}
            </div>

            <div className="bg-[var(--catalogue-bg)] rounded-2xl p-5 sm:p-6 border border-[var(--border)] mb-5">
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                Custom Branded Paper Cup Printing
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Alongside ready stock prints, cafés, restaurants, beverage brands,
                and caterers can contact our Rajendra Nagar, Gorakhpur desk to
                enquire about custom logo-printed paper cups across standard
                capacities. Share your artwork requirements and volume estimate
                for current batch feasibility and direct pricing.
              </p>
            </div>

            <p className="inline-flex items-start gap-2 text-xs text-[var(--text-secondary)]">
              <Info size={14} className="text-[var(--accent)] shrink-0 mt-0.5" />
              <span>
                General guidance only: suitability depends on your specific
                serving temperature, beverage type, and portion volume. Please
                confirm specifications directly with our sales team before
                ordering.
              </span>
            </p>
          </div>
        </section>

        {/* Wholesale FAQs */}
        <FaqSection faqs={B2B_FAQS} bgClass="bg-[var(--catalogue-bg)]" />

        {/* Wholesale Enquiry CTA & Related Links */}
        <section className="py-14 sm:py-18 bg-[var(--surface)] border-t border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-8 border border-[var(--border)] shadow-[var(--shadow-card)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                  Request a Bulk Quotation
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
                >
                  <span>Open Enquiry Form</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-mono font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
                >
                  <Phone size={15} className="text-[var(--accent)]" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
                <a
                  href={EMAIL_HREF}
                  className="inline-flex items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-medium px-5 py-3 rounded-xl text-sm transition-colors"
                >
                  <Mail size={15} className="text-[var(--accent)]" />
                  <span>{EMAIL_ADDRESS}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <span className="text-[var(--text-secondary)]">Related pages:</span>
              <Link
                href="/about"
                className="text-[var(--accent)] hover:underline"
              >
                About Laalji Associates
              </Link>
              <Link
                href="/facility"
                className="text-[var(--accent)] hover:underline"
              >
                Manufacturing Facility
              </Link>
              <Link
                href="/contact"
                className="text-[var(--accent)] hover:underline"
              >
                Contact &amp; Wholesale Quotations
              </Link>
            </div>
          </div>
        </section>
      </InnerPageLayout>
    </>
  );
}
