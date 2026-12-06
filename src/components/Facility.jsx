'use client';

import Image from 'next/image';

const FACILITY_IMAGES = [
  {
    src: '/paper_cup_machine_1_1773857554013.png',
    alt: 'High-speed automated paper cup forming machine at Laalji Associates',
    caption: 'High-Speed Paper Cup Forming Machine',
  },
  {
    src: '/paper_cup_machine_2_1773857569696.png',
    alt: 'Automated quality inspection line for disposable paper cups',
    caption: 'Quality Inspection Line',
  },
  {
    src: '/media__1773855757902.png',
    alt: 'Manufacturing floor at Rajendra Nagar paper cup plant',
    caption: 'Production Floor',
  },
  {
    src: '/media__1773856550197.png',
    alt: 'Finished paper cup batch quality check',
    caption: 'Cup Quality Check',
  },
  {
    src: '/media__1773857029077.png',
    alt: 'Packaged paper cup cartons stored for dispatch',
    caption: 'Finished Product Storage',
  },
];

const STATS = [
  { value: 'High-Speed', label: 'Automated Machinery' },
  { value: '100M+', label: 'Cups Per Year' },
  { value: 'FSSAI', label: 'Food-Grade Standards' },
  { value: '6 Sizes', label: '50ml to 250ml Range' },
];

export default function Facility() {
  return (
    <section
      id="facility"
      className="py-24 bg-white border-t border-stone-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block font-mono text-brand-red font-semibold text-xs tracking-[0.2em] uppercase mb-3">
            Our Facility
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-stone-900 mb-5">
            Manufacturing Excellence
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Equipped with high-speed automated paper cup forming lines for
            consistent rim curling, leak-proof bottom sealing, and reliable
            daily output in Gorakhpur.
          </p>
        </div>

        {/* Metrics Row */}
        <div
          data-stagger-group
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              data-stagger-item
              className="bg-stone-900 rounded-2xl p-6 text-center border border-stone-800"
            >
              <p className="font-mono text-red-400 font-bold text-2xl md:text-3xl mb-1">
                {stat.value}
              </p>
              <p className="text-stone-400 text-xs font-semibold uppercase tracking-[0.14em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Factory Photo Grid */}
        <div data-reveal className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="col-span-2 row-span-2 relative">
            <div className="relative rounded-2xl overflow-hidden h-full group border border-stone-200 min-h-[280px]">
              <Image
                src={FACILITY_IMAGES[0].src}
                alt={FACILITY_IMAGES[0].alt}
                fill
                className="object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end">
                <p className="text-white font-semibold p-6 text-lg tracking-wide">
                  {FACILITY_IMAGES[0].caption}
                </p>
              </div>
            </div>
          </div>

          {FACILITY_IMAGES.slice(1).map((image) => (
            <div
              key={image.src}
              className="relative rounded-2xl overflow-hidden aspect-square group border border-stone-200"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end">
                <p className="text-white font-medium p-4 text-sm tracking-wide">
                  {image.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
