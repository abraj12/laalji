'use client';

import { CupSoda, ShieldCheck, Truck } from 'lucide-react';

const FEATURES = [
  {
    icon: CupSoda,
    title: '6 Standard Sizes',
    description:
      '50ml, 80ml, 100ml, 150ml, 210ml, 250ml, plus custom dimensions on bulk order.',
  },
  {
    icon: ShieldCheck,
    title: '100% Quality Assured',
    description:
      'Automated, hygienic food-grade manufacturing ensuring leak-proof strength.',
  },
  {
    icon: Truck,
    title: 'Fast Bulk Delivery',
    description:
      'High-speed production capacity built to fulfill distributor orders on schedule.',
  },
];

export default function Features() {
  return (
    <section
      aria-label="Manufacturing Highlights"
      className="bg-brand-bg py-12 sm:py-16 lg:py-20 relative z-10 -mt-6 sm:-mt-10 lg:-mt-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-stagger-group
          className="flex flex-col md:flex-row flex-wrap gap-5 sm:gap-6 lg:gap-8"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                data-stagger-item
                className="w-full md:flex-1 min-w-0 bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-stone-200/80 flex flex-col items-start"
              >
                <div className="w-12 h-12 bg-red-50 text-brand-red rounded-xl flex items-center justify-center mb-5 border border-red-100 shrink-0">
                  <Icon size={24} />
                </div>
                <h2 className="text-xl font-bold text-stone-900 mb-2.5">
                  {feature.title}
                </h2>
                <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
