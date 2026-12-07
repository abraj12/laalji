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
import Breadcrumbs from '@/components/Breadcrumbs';
import StructuredData from '@/components/StructuredData';
import {
  BULK_QUOTE_WHATSAPP_URL,
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  ILLUSTRATIVE_ASSETS,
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
    "Explore Laalji Associates' paper cup range in 50 ml, 80 ml, 100 ml, 150 ml, 210 ml and 250 ml sizes for tea, coffee, beverages and wholesale requirements.",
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
    images: [
      {
        url: ILLUSTRATIVE_ASSETS.productRangeStudio.src,
        width: ILLUSTRATIVE_ASSETS.productRangeStudio.width,
        height: ILLUSTRATIVE_ASSETS.productRangeStudio.height,
        alt: ILLUSTRATIVE_ASSETS.productRangeStudio.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Disposable Paper Cups 50ml–250ml | Laalji Associates',
    description:
      'Explore all six disposable paper cup capacities (50 ml to 250 ml) for tea, coffee, beverages, and catering.',
    images: [ILLUSTRATIVE_ASSETS.productRangeStudio.src],
  },
};

const SELECTION_GUIDE = [
  {
    size: '50 ml',
    product: 'Espresso & Tasting Paper Cup',
    guidance: 'Espresso shots, beverage samples, small tasting portions',
  },
  {
    size: '80 ml',
    product: 'Tea / Chai Paper Cup',
    guidance: 'Everyday tea and chai servings at stalls, offices, and kiosks',
  },
  {
    size: '100 ml',
    product: 'Coffee Paper Glass',
    guidance: 'Measured coffee servings, café counters, office hospitality',
  },
  {
    size: '150 ml',
    product: 'Beverage Paper Cup',
    guidance: 'Medium beverage portions, water service, casual gatherings',
  },
  {
    size: '210 ml',
    product: 'Catering Paper Cup',
    guidance: 'Larger catering servings, restaurants, functions, and events',
  },
  {
    size: '250 ml',
    product: 'Cold Drink & Juice Paper Cup',
    guidance: 'Large cold drinks, fresh juices, and tall beverage service',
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
        itemBasePath="/products"
      />
      <InnerPageLayout>
        {/* Intro & Studio Lineup Banner */}
        <section className="py-12 sm:py-16 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[{ name: 'Home', href: '/' }, { name: 'Products' }]}
            />

            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
              <div className="w-full lg:w-1/2 min-w-0">
                <p className="font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-3">
                  Wholesale Catalogue
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[var(--text-primary)] leading-[1.12] mb-5">
                  Disposable Paper Cups for Tea, Coffee, Beverages and More
                </h1>
                <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
                  Laalji Associates supplies disposable paper cups and paper
                  glasses in six practical capacities—50 ml, 80 ml, 100 ml, 150
                  ml, 210 ml, and 250 ml—for retailers, tea stalls, cafés,
                  catering services, and wholesale buyers in Gorakhpur, Uttar
                  Pradesh. Because pricing depends on capacity selection and
                  order volume, all quotations are provided directly on request.
                </p>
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
                    className="inline-flex items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-5 py-3.5 rounded-xl text-sm transition-colors"
                  >
                    <MessageSquare size={16} className="text-[var(--accent)]" />
                    <span>WhatsApp Desk</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              <div className="w-full lg:w-1/2 min-w-0">
                <figure className="rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--catalogue-bg)] shadow-[var(--shadow-card)]">
                  <Image
                    src={ILLUSTRATIVE_ASSETS.productRangeStudio.src}
                    alt={ILLUSTRATIVE_ASSETS.productRangeStudio.alt}
                    width={ILLUSTRATIVE_ASSETS.productRangeStudio.width}
                    height={ILLUSTRATIVE_ASSETS.productRangeStudio.height}
                    priority
                    sizes="(max-width: 1024px) 94vw, 48vw"
                    className="w-full h-auto object-cover"
                  />
                  <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)] bg-[var(--surface)] border-t border-[var(--border)]">
                    {ILLUSTRATIVE_ASSETS.productRangeStudio.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Six Product Cards using Existing Real Product Images */}
        <section className="py-14 sm:py-20 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-2">
                Available Paper Cup Sizes (50 ml – 250 ml)
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Select any size below to enquire directly via our contact form or
                WhatsApp.
              </p>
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
                          {product.size}
                        </span>
                        <span className="text-xs font-medium text-[var(--text-secondary)]">
                          {product.spec}
                        </span>
                      </div>

                      <div className="w-full aspect-[4/3] overflow-hidden rounded-xl mb-5 bg-[var(--catalogue-bg)] border border-[var(--border)] flex items-center justify-center p-4">
                        <div className="relative w-full h-full">
                          <Image
                            src={product.img}
                            alt={product.alt}
                            fill
                            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 42vw, 26vw"
                            className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-[var(--text-primary)] leading-snug mb-2.5">
                        {product.name}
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
                      <Link
                        href={`/contact?size=${encodeURIComponent(product.size)}`}
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-colors"
                      >
                        <span>Enquire About This Size</span>
                        <ArrowRight size={15} />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(product.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
                      >
                        <MessageSquare size={14} />
                        <span>WhatsApp Quote ({product.size})</span>
                        <ArrowUpRight size={13} />
                      </a>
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
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-3">
                Capacity Selection Guide
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Compare all six disposable paper cup capacities side by side.
              </p>
            </div>

            <div className="flex flex-col gap-3 mb-5">
              {SELECTION_GUIDE.map((row) => (
                <div
                  key={row.size}
                  className="bg-[var(--catalogue-bg)] rounded-xl p-4 sm:px-6 border border-[var(--border)] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
                >
                  <span className="font-mono font-bold text-sm text-[var(--accent)] sm:w-24 shrink-0">
                    {row.size}
                  </span>
                  <span className="font-bold text-sm sm:text-base text-[var(--text-primary)] sm:w-64 shrink-0">
                    {row.product}
                  </span>
                  <span className="text-sm text-[var(--text-secondary)] flex-1 min-w-0">
                    {row.guidance}
                  </span>
                </div>
              ))}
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

        {/* Wholesale Enquiry CTA & Related Links */}
        <section className="py-14 sm:py-18 bg-[var(--catalogue-bg)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-8 border border-[var(--border)] shadow-[var(--shadow-card)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                  Request a Bulk Quotation
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                  Share the cup capacity you need, your intended beverage or
                  catering application, and your approximate requirement so our
                  Gorakhpur team can respond with current details.
                </p>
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
