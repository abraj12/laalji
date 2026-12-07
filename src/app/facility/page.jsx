import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Layers, MapPin, PackageCheck, Settings2 } from 'lucide-react';
import InnerPageLayout from '@/components/InnerPageLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import StructuredData from '@/components/StructuredData';
import {
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  ILLUSTRATIVE_ASSETS,
  SITE_URL,
} from '@/data/catalog';

export const metadata = {
  title: {
    absolute: 'Paper Cup Manufacturing Facility | Laalji Associates',
  },
  description:
    "Learn about Laalji Associates' paper cup manufacturing and wholesale supply operations in Gorakhpur, Uttar Pradesh, and explore the paper cup production process.",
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
      'Overview of paper cup manufacturing stages, roll feeding, cup forming, batch stacking, and bulk packing at Laalji Associates in Gorakhpur.',
    images: [
      {
        url: ILLUSTRATIVE_ASSETS.wideFloor.src,
        width: ILLUSTRATIVE_ASSETS.wideFloor.width,
        height: ILLUSTRATIVE_ASSETS.wideFloor.height,
        alt: ILLUSTRATIVE_ASSETS.wideFloor.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paper Cup Manufacturing Facility | Laalji Associates',
    description:
      'Explore paper cup production stages and wholesale supply operations at Laalji Associates, Gorakhpur.',
    images: [ILLUSTRATIVE_ASSETS.wideFloor.src],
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
  {
    ...ILLUSTRATIVE_ASSETS.wideProductionLine,
    badge: 'Illustrative',
  },
  {
    ...ILLUSTRATIVE_ASSETS.paperRollFeed,
    badge: 'Illustrative',
  },
  {
    ...ILLUSTRATIVE_ASSETS.conveyorLine,
    badge: 'Illustrative',
  },
  {
    src: '/media__1773856550197.png',
    width: 638,
    height: 532,
    alt: 'Laalji Associates factory banner displayed in Dwarikapuri Colony, Rajendra Nagar, Gorakhpur',
    caption: 'Laalji Associates facility signboard — Rajendra Nagar, Gorakhpur',
    badge: 'Facility Photo',
  },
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
        {/* Introduction */}
        <section className="py-12 sm:py-16 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[{ name: 'Home', href: '/' }, { name: 'Facility' }]}
            />

            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
              <div className="w-full lg:w-1/2 min-w-0">
                <p className="font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-3">
                  Manufacturing &amp; Operations
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[var(--text-primary)] leading-[1.12] mb-5">
                  Paper Cup Manufacturing and Production Facility
                </h1>
                <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
                  Located at Dwarikapuri Colony, Rajendra Nagar, Gorakhnath
                  Road in Gorakhpur, Uttar Pradesh, Laalji Associates operates
                  dedicated manufacturing and wholesale supply operations for
                  50 ml to 250 ml disposable paper cups.
                </p>
                <span className="inline-flex items-center gap-2 bg-[var(--accent-soft)] text-[var(--accent)] font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-xl border border-[var(--border)]">
                  <MapPin size={15} className="shrink-0" />
                  <span>Rajendra Nagar, Gorakhpur — 273015</span>
                </span>
              </div>

              <div className="w-full lg:w-1/2 min-w-0">
                <figure className="rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--catalogue-bg)] shadow-[var(--shadow-card)]">
                  <Image
                    src={ILLUSTRATIVE_ASSETS.wideFloor.src}
                    alt={ILLUSTRATIVE_ASSETS.wideFloor.alt}
                    width={ILLUSTRATIVE_ASSETS.wideFloor.width}
                    height={ILLUSTRATIVE_ASSETS.wideFloor.height}
                    priority
                    sizes="(max-width: 1024px) 94vw, 48vw"
                    className="w-full h-auto object-cover"
                  />
                  <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)] bg-[var(--surface)] border-t border-[var(--border)]">
                    {ILLUSTRATIVE_ASSETS.wideFloor.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Broad Manufacturing Overview */}
        <section className="py-14 sm:py-20 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-3">
                Paper Cup Production Workflow Overview
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Standard disposable paper cup manufacturing moves through three
                broad operational stages—from raw paper feeding through cup
                shaping to finished carton packing for wholesale dispatch.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              {PROCESS_STAGES.map((stage) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.step}
                    className="w-full md:flex-1 min-w-0 bg-[var(--surface)] rounded-[var(--radius-card)] p-6 border border-[var(--border)] shadow-[var(--shadow-card)]"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <span className="font-mono text-xs font-bold text-stone-400">
                        STAGE {stage.step}
                      </span>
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
            <div className="max-w-3xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-3">
                Production Line &amp; Facility Visuals
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Illustrative paper cup equipment visuals shown alongside our
                Gorakhpur facility signage.
              </p>
            </div>

            <div className="flex flex-wrap gap-6">
              {GALLERY_ITEMS.map((item) => (
                <figure
                  key={item.src}
                  className="w-full md:w-[calc(50%-0.75rem)] min-w-0 rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--catalogue-bg)] shadow-[var(--shadow-card)] flex flex-col justify-between"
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
                  <figcaption className="px-4 py-3 text-xs text-[var(--text-secondary)] bg-[var(--surface)] border-t border-[var(--border)] flex items-center justify-between gap-2">
                    <span>{item.caption}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-semibold shrink-0">
                      {item.badge}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Finished Products & Packing */}
        <section className="py-14 sm:py-20 bg-[var(--catalogue-bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-3">
                Finished Cups &amp; Wholesale Packaging
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Once formed, cups are stacked and arranged into cartons for bulk
                and wholesale requirements across our six standard sizes.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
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
              <figure className="w-full md:w-1/2 min-w-0 rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                <Image
                  src={ILLUSTRATIVE_ASSETS.packingCartons.src}
                  alt={ILLUSTRATIVE_ASSETS.packingCartons.alt}
                  width={ILLUSTRATIVE_ASSETS.packingCartons.width}
                  height={ILLUSTRATIVE_ASSETS.packingCartons.height}
                  sizes="(max-width: 768px) 94vw, 48vw"
                  className="w-full h-auto object-cover"
                />
                <figcaption className="px-4 py-2.5 text-xs text-[var(--text-secondary)] border-t border-[var(--border)]">
                  {ILLUSTRATIVE_ASSETS.packingCartons.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* CTA & Related Links */}
        <section className="py-12 sm:py-16 bg-[var(--surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                Discuss Your Bulk Paper Cup Requirement
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                Connect with our Gorakhpur team regarding sizes, stock
                availability, or factory enquiries.
              </p>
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
