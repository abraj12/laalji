'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const FACILITY_IMAGES = [
  {
    src: '/paper_cup_machine_1_1773857554013.png',
    alt: 'Illustrative view of automated paper cup forming machine feeding paper roll',
    caption: 'Illustrative Cup Forming Machine',
  },
  {
    src: '/paper_cup_machine_2_1773857569696.png',
    alt: 'Illustrative conveyor and stacking line for formed paper cups',
    caption: 'Illustrative Stacking & Conveyor Line',
  },
  {
    src: '/hero-bg-poster.jpg',
    alt: 'Illustrative paper cup manufacturing production line floor',
    caption: 'Illustrative Production Floor',
  },
  {
    src: '/media__1773856550197.png',
    alt: 'Laalji Associates factory signboard in Rajendra Nagar, Gorakhpur',
    caption: 'Gorakhpur Facility Signboard',
  },
  {
    src: '/stack_of_red_tea_cups_1773856775041.png',
    alt: 'Stacked finished red tea paper cups',
    caption: 'Finished Paper Cup Batches',
  },
];

const STATS = [
  { value: 'Automated', label: 'Cup Forming Lines' },
  { value: '6 Sizes', label: '50 ml to 250 ml Range' },
  { value: 'Custom', label: 'Brand Printing Enquiries' },
  { value: 'Mon – Sat', label: '8:00 AM – 7:00 PM' },
];

export default function Facility() {
  return (
    <section
      id="facility"
      className="py-16 sm:py-24 bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-3">
            Our Facility
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] mb-4 sm:mb-5">
            Manufacturing Facility
          </h2>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg">
            Equipped with automated paper cup forming machinery in Rajendra
            Nagar, Gorakhpur, supporting consistent rim curling, forming, and
            batch inspection.
          </p>
        </div>

        {/* Metrics Flex Row */}
        <div
          data-stagger-group
          className="flex flex-wrap gap-3 sm:gap-4 mb-10 sm:mb-12"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              data-stagger-item
              className="w-[calc(50%-0.375rem)] md:w-[calc(25%-0.75rem)] min-w-0 bg-[var(--catalogue-bg)] rounded-2xl p-5 sm:p-6 text-center border border-[var(--border)] flex flex-col justify-center"
            >
              <p className="font-mono text-[var(--accent)] font-bold text-xl sm:text-2xl md:text-3xl mb-1">
                {stat.value}
              </p>
              <p className="text-[var(--text-secondary)] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Factory Photo Flex Gallery */}
        <div data-reveal className="flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-1/2 min-w-0 flex">
            <div className="relative w-full rounded-2xl overflow-hidden group border border-[var(--border)] min-h-[250px] sm:min-h-[340px] lg:min-h-[420px]">
              <Image
                src={FACILITY_IMAGES[0].src}
                alt={FACILITY_IMAGES[0].alt}
                fill
                sizes="(max-width: 1024px) 94vw, 48vw"
                className="object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end">
                <p className="text-white font-semibold p-5 sm:p-6 text-base sm:text-lg tracking-wide">
                  {FACILITY_IMAGES[0].caption}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 min-w-0 flex flex-wrap gap-4">
            {FACILITY_IMAGES.slice(1).map((image) => (
              <div
                key={image.src}
                className="w-[calc(50%-0.5rem)] min-w-0 relative rounded-2xl overflow-hidden aspect-square group border border-[var(--border)]"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end">
                  <p className="text-white font-medium p-3 sm:p-4 text-xs sm:text-sm tracking-wide">
                    {image.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/facility"
            className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold px-6 py-3.5 rounded-xl transition-colors group text-sm tracking-wide uppercase"
          >
            <span>Explore Facility</span>
            <ArrowRight
              size={18}
              className="transform group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
