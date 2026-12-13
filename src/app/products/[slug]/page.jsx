import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageSquare,
  Package,
  Phone,
} from 'lucide-react';
import InnerPageLayout from '@/components/InnerPageLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import StructuredData from '@/components/StructuredData';
import {
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  OG_IMAGES,
  PHONE_DISPLAY,
  PHONE_HREF,
  PRODUCTS,
  SITE_URL,
  buildWhatsAppUrl,
  getProductBySlug,
} from '@/data/catalog';

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {};
  }

  const pageUrl = `${SITE_URL}/products/${product.slug}`;

  return {
    title: {
      absolute: `${product.seoTitle} | ${BUSINESS_NAME}`,
    },
    description: product.seoDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: pageUrl,
      siteName: BUSINESS_NAME,
      title: `${product.seoTitle} | ${BUSINESS_NAME}`,
      description: product.seoDescription,
      images: [OG_IMAGES.products],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.seoTitle} | ${BUSINESS_NAME}`,
      description: product.seoDescription,
      images: [OG_IMAGES.products.url],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/products/${product.slug}`;
  const whatsappUrl = buildWhatsAppUrl(product.whatsappMessage);
  const otherProducts = PRODUCTS.filter((item) => item.slug !== product.slug);

  const breadcrumbs = [
    { name: 'Home', url: CANONICAL_HOME_URL },
    { name: 'Products', url: `${SITE_URL}/products` },
    { name: product.name, url: pageUrl },
  ];

  return (
    <>
      <StructuredData
        pageType="ItemPage"
        pageUrl={pageUrl}
        pageId={`${pageUrl}#webpage`}
        pageName={`${product.name} | ${BUSINESS_NAME}`}
        pageDescription={product.seoDescription}
        breadcrumbs={breadcrumbs}
        productEntity={product}
      />
      <InnerPageLayout>
        <section className="py-12 sm:py-16 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Products', href: '/products' },
                { name: product.size },
              ]}
            />

            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
              <div className="w-full lg:w-1/2 min-w-0">
                <div className="w-full max-w-md mx-auto aspect-square rounded-[var(--radius-card)] bg-[var(--catalogue-bg)] border border-[var(--border)] shadow-[var(--shadow-card)] flex items-center justify-center p-8">
                  <div className="relative w-full h-full">
                    <Image
                      src={product.img}
                      alt={product.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 84vw, 38vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-xs font-bold">
                    {product.size} ({product.ozApprox})
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    {product.spec}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] leading-[1.14] mb-4">
                  {product.name}
                </h1>

                <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
                  {product.detailedDesc}
                </p>

                <div className="bg-[var(--catalogue-bg)] rounded-2xl p-5 border border-[var(--border)] mb-6">
                  <h2 className="text-sm font-bold text-[var(--text-primary)] mb-3">
                    Common Commercial Applications
                  </h2>
                  <ul className="space-y-2 list-none p-0 m-0">
                    {product.useCases.map((uc) => (
                      <li
                        key={uc}
                        className="flex items-center gap-2.5 text-sm text-[var(--text-primary)] font-medium"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[var(--accent)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{uc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)] mb-7">
                  <Package
                    size={18}
                    className="text-[var(--accent)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[var(--text-primary)] font-semibold">
                      Finish &amp; Packing:
                    </strong>{' '}
                    {product.finish}. {product.packagingNote}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors"
                  >
                    <MessageSquare size={16} aria-hidden="true" />
                    <span>WhatsApp Quote ({product.size})</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <Link
                    href={`/contact?size=${encodeURIComponent(product.size)}`}
                    className="inline-flex items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-5 py-3.5 rounded-xl text-sm transition-colors"
                  >
                    <span>Wholesale Enquiry Form</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Factory Channels */}
        <section className="py-12 sm:py-14 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-1">
                Direct Factory Desk — Gorakhpur
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Pricing depends on capacity selection and bulk order volume.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-[var(--surface)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-mono font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <Phone size={15} className="text-[var(--accent)]" aria-hidden="true" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                href={EMAIL_HREF}
                className="inline-flex items-center gap-2 bg-[var(--surface)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-medium px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <Mail size={15} className="text-[var(--accent)]" aria-hidden="true" />
                <span>{EMAIL_ADDRESS}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Other Cup Capacities */}
        <section className="py-14 sm:py-18 bg-[var(--surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                Other Paper Cup Capacities
              </h2>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>All 6 Sizes</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              {otherProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(20%-0.8rem)] min-w-0 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] rounded-2xl p-4 border border-[var(--border)] transition-colors flex flex-col gap-3 group"
                >
                  <div className="relative w-full aspect-[4/3] bg-white rounded-xl border border-[var(--border)] p-2">
                    <Image
                      src={item.img}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 42vw, 18vw"
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-bold text-[var(--accent)] block mb-0.5">
                      {item.size}
                    </span>
                    <span className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug block">
                      {item.name}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </InnerPageLayout>
    </>
  );
}
