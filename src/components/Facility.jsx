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
      className="py-16 sm:py-24 bg-white border-t border-stone-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block font-mono text-brand-red font-semibold text-xs tracking-[0.2em] uppercase mb-3">
            Our Facility
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 mb-4 sm:mb-5">
            Manufacturing Excellence
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Equipped with high-speed automated paper cup forming lines for
            consistent rim curling, leak-proof bottom sealing, and reliable
            daily output in Gorakhpur.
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
              className="w-[calc(50%-0.375rem)] md:w-[calc(25%-0.75rem)] min-w-0 bg-stone-900 rounded-2xl p-5 sm:p-6 text-center border border-stone-800 flex flex-col justify-center"
            >
              <p className="font-mono text-red-400 font-bold text-xl sm:text-2xl md:text-3xl mb-1">
                {stat.value}
              </p>
              <p className="text-stone-400 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Factory Photo Flex Gallery */}
        <div data-reveal className="flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-1/2 min-w-0 flex">
            <div className="relative w-full rounded-2xl overflow-hidden group border border-stone-200 min-h-[250px] sm:min-h-[340px] lg:min-h-[420px]">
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
                className="w-[calc(50%-0.5rem)] min-w-0 relative rounded-2xl overflow-hidden aspect-square group border border-stone-200"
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
      </div>
    </section>
  );
}
