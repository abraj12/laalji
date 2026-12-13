import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Layers, MapPin, PackageCheck, Settings2 } from 'lucide-react';
import InnerPageLayout from '@/components/InnerPageLayout';
import PageHero from '@/components/PageHero';
import StructuredData from '@/components/StructuredData';
import {
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  FACILITY_MEDIA,
  OG_IMAGES,
  PRODUCTS,
  SITE_URL,
} from '@/data/catalog';

export const metadata = {
  title: {
    absolute: 'Paper Cup Manufacturing Facility | Laalji Associates',
  },
  description:
    'Paper cup manufacturing facility at Rajendra Nagar, Gorakhpur producing 50 ml to 250 ml disposable cups with automated forming & packing.',
  alternates: {
    canonical: `${SITE_URL}/facility`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}/facility`,
    siteName: BUSINESS_NAME,
    title: 'Paper Cup Manufacturing Facility | Laalji Associates',
    description:
      'Paper cup manufacturing stages, roll feeding, cup forming, stacking, and bulk packing at Laalji Associates in Gorakhpur.',
    images: [OG_IMAGES.facility],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paper Cup Manufacturing Facility | Laalji Associates',
    description:
      'Explore paper cup production stages and wholesale supply operations at Laalji Associates, Gorakhpur.',
    images: [OG_IMAGES.facility.url],
  },
};

const PROCESS_STAGES = [
  {
    icon: Layers,
    step: '01',
    title: 'Paper Roll Feeding',
    desc: 'Base paper stock is positioned onto feed spindles for smooth, continuous sheet feeding into forming tooling.',
  },
  {
    icon: Settings2,
    step: '02',
    title: 'Cup Body & Rim Forming',
    desc: 'Automated forming stations shape the sidewall cone, base closure, and upper drinking rim across standard capacities.',
  },
  {
    icon: PackageCheck,
    step: '03',
    title: 'Collection, Inspection & Packing',
    desc: 'Formed cups transfer onto collection tracks for stacking, visual checking, and carton packing for wholesale dispatch.',
  },
];

const GALLERY_ITEMS = [
  FACILITY_MEDIA.wideProductionLine,
  FACILITY_MEDIA.paperRollFeed,
  FACILITY_MEDIA.conveyorLine,
  FACILITY_MEDIA.facilitySignboard,
];

export default function FacilityPage() {
  const breadcrumbs = [
    { name: 'Home', url: CANONICAL_HOME_URL },
    { name: 'Facility', url: `${SITE_URL}/facility` },
  ];

  return (
    <>
      <StructuredData
        pageType="WebPage"
        pageUrl={`${SITE_URL}/facility`}
        pageId={`${SITE_URL}/facility#webpage`}
        pageName="Paper Cup Manufacturing Facility | Laalji Associates"
        pageDescription="Overview of paper cup manufacturing and wholesale supply operations in Gorakhpur, Uttar Pradesh."
        breadcrumbs={breadcrumbs}
      />
      <InnerPageLayout>
        <PageHero
          breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Facility' }]}
          title="Paper Cup Manufacturing and Production Facility"
          description="Dedicated manufacturing and wholesale supply operations in Dwarikapuri Colony, Rajendra Nagar, Gorakhpur for 50 ml to 250 ml disposable paper cups."
          heroImage={FACILITY_MEDIA.wideFloor}
        >
          <span className="inline-flex items-center gap-2 bg-white/15 text-emerald-200 border border-white/25 lg:bg-[var(--accent-soft)] lg:text-[var(--accent)] lg:border-[var(--border)] font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-xl">
            <MapPin size={15} className="shrink-0" />
            <span>Rajendra Nagar, Gorakhpur — 273015</span>
          </span>
        </PageHero>

        {/* Broad Manufacturing Overview */}
        <section className="py-14 sm:py-20 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Paper Cup Production Workflow Overview
              </h2>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              {PROCESS_STAGES.map((stage) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.step}
                    className="w-full md:flex-1 min-w-0 bg-[var(--surface)] rounded-[var(--radius-card)] p-6 border border-[var(--border)] shadow-[var(--shadow-card)]"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mb-4">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Production Gallery */}
        <section className="py-14 sm:py-20 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Production Line &amp; Facility Visuals
              </h2>
            </div>

            <div className="flex flex-wrap gap-6">
              {GALLERY_ITEMS.map((item) => (
                <div
                  key={item.src}
                  className="w-full md:w-[calc(50%-0.75rem)] min-w-0 rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--catalogue-bg)] shadow-[var(--shadow-card)]"
                >
                  <div className="relative w-full aspect-[16/9] bg-stone-100">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 94vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Finished Products & Packing */}
        <section className="py-14 sm:py-20 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Finished Cups &amp; Wholesale Packaging
              </h2>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/2 min-w-0 rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                <Image
                  src={FACILITY_MEDIA.stackedCups.src}
                  alt={FACILITY_MEDIA.stackedCups.alt}
                  width={FACILITY_MEDIA.stackedCups.width}
                  height={FACILITY_MEDIA.stackedCups.height}
                  sizes="(max-width: 768px) 94vw, 48vw"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="w-full md:w-1/2 min-w-0 rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                <Image
                  src={FACILITY_MEDIA.packingCartons.src}
                  alt={FACILITY_MEDIA.packingCartons.alt}
                  width={FACILITY_MEDIA.packingCartons.width}
                  height={FACILITY_MEDIA.packingCartons.height}
                  sizes="(max-width: 768px) 94vw, 48vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="mt-10 bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-8 border border-[var(--border)] shadow-[var(--shadow-card)] flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/2 min-w-0">
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  Bulk Packaging &amp; Batch Consistency
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Every production run across our 50 ml, 80 ml, 100 ml, 150 ml,
                  210 ml, and 250 ml lines goes through rim inspection and clean
                  sleeve nesting before carton sealing so wholesale stockists and
                  event buyers receive uniform stacks ready for counter use.
                </p>
              </div>
              <div className="w-full md:w-1/2 min-w-0">
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  Gorakhpur &amp; Regional Wholesale Dispatch
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Operating from Dwarikapuri Colony, Rajendra Nagar, Gorakhnath
                  Road, Gorakhpur (273015), our unit coordinates local pick-up
                  and commercial wholesale supply across Gorakhpur, Kushinagar,
                  Deoria, Basti, Maharajganj, Sant Kabir Nagar, Azamgarh, and
                  Uttar Pradesh Monday through Saturday, 8:00 AM to 7:00 PM.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 bg-[var(--surface)] hover:bg-[var(--accent-soft)] border border-[var(--border)] rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <span className="font-mono text-[var(--accent)] font-bold">
                    {product.size}
                  </span>
                  <span>{product.name.replace(product.size, '').trim()}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA & Related Links */}
        <section className="py-12 sm:py-16 bg-[var(--surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                Discuss Your Bulk Paper Cup Requirement
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                <span>Discuss Your Bulk Requirement</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <span>View Product Sizes</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <span>About Us</span>
              </Link>
            </div>
          </div>
        </section>
      </InnerPageLayout>
    </>
  );
}
