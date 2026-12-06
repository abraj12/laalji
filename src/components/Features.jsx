'use client';

import { CupSoda, Factory, PhoneCall } from 'lucide-react';

const FEATURES = [
  {
    icon: CupSoda,
    title: '6 Standard Sizes',
    description:
      '50 ml, 80 ml, 100 ml, 150 ml, 210 ml, and 250 ml capacities, plus custom runs for bulk orders.',
  },
  {
    icon: Factory,
    title: 'Automated Forming',
    description:
      'Dedicated cup-forming machinery in Gorakhpur for consistent sizing and clean finishing.',
  },
  {
    icon: PhoneCall,
    title: 'Direct Wholesale Enquiries',
    description:
      'Speak directly with our Gorakhpur facility for commercial and distributor quotations.',
  },
];

export default function Features() {
  return (
    <section
      aria-label="Manufacturing Highlights"
      className="bg-[var(--catalogue-bg)] py-12 sm:py-16 lg:py-20 relative z-10 -mt-6 sm:-mt-10 lg:-mt-14"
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
                className="w-full md:flex-1 min-w-0 bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-8 shadow-[var(--shadow-card)] border border-[var(--border)] flex flex-col items-start"
              >
                <div className="w-12 h-12 bg-[var(--accent-soft)] text-[var(--accent)] rounded-xl flex items-center justify-center mb-5 border border-[var(--border)] shrink-0">
                  <Icon size={22} />
                </div>
                <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2.5">
                  {feature.title}
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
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
