'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, CupSoda } from 'lucide-react';
import { BUSINESS_NAME } from '@/data/catalog';

const POINTS = [
  'Automated Cup Forming',
  'Bulk & Wholesale Orders',
  'Direct Factory Enquiries',
  'Six Standard Capacities',
  'Custom Printing Available',
  'Serving Gorakhpur & UP',
];

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16">
          {/* Local Factory & Product Flex Gallery */}
          <div
            data-reveal
            className="w-full lg:w-1/2 min-w-0 flex flex-row gap-3 sm:gap-4"
          >
            <div className="flex-1 min-w-0 flex flex-col gap-3 sm:gap-4">
              <div className="relative rounded-2xl overflow-hidden w-full h-44 sm:h-52 shadow-sm border border-[var(--border)]">
                <Image
                  src="/red_yellow_green_paper_cups_1773856760723.png"
                  alt="Assorted printed paper cups with sleeves"
                  fill
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden w-full h-56 sm:h-64 shadow-sm border border-[var(--border)]">
                <Image
                  src="/stack_of_red_tea_cups_1773856775041.png"
                  alt="Stack of red printed tea paper cups"
                  fill
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col gap-3 sm:gap-4 pt-6 sm:pt-10">
              <div className="relative rounded-2xl overflow-hidden w-full h-56 sm:h-64 shadow-sm border border-[var(--border)]">
                <Image
                  src="/paper_cup_machine_1_1773857554013.png"
                  alt="Automated paper cup forming machine"
                  fill
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden w-full h-44 sm:h-52 shadow-sm border border-[var(--border)]">
                <Image
                  src="/paper_cup_machine_2_1773857569696.png"
                  alt="Paper cup conveyor and stacking line"
                  fill
                  sizes="(max-width: 1024px) 46vw, 24vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Editorial Content */}
          <div
            data-reveal
            className="w-full lg:w-1/2 min-w-0 flex flex-col items-start"
          >
            <span className="inline-block font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-3">
              About The Factory
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] mb-5 sm:mb-6 leading-[1.1]">
              Gorakhpur&apos;s Dedicated
              <span className="block text-[var(--accent)]">
                Paper Cup Manufacturer
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] text-base sm:text-lg mb-4 sm:mb-5 leading-relaxed">
              <strong className="text-[var(--text-primary)] font-semibold">
                {BUSINESS_NAME}
              </strong>{' '}
              operates a paper cup and paper glass manufacturing facility at
              Dwarikapuri Colony, Rajendra Nagar, Gorakhpur, producing
              disposable paper cups across multiple practical capacities.
            </p>
            <p className="text-[var(--text-secondary)] text-base sm:text-lg mb-7 sm:mb-8 leading-relaxed">
              Our range serves{' '}
              <strong className="text-[var(--text-primary)] font-semibold">
                tea stalls, restaurants, hotels, event organizers, catering
                services, and wholesale distributors
              </strong>{' '}
              looking for consistent supply and direct factory enquiries.
            </p>

            <div className="w-full bg-[var(--accent-soft)] border border-[var(--border)] rounded-2xl p-4 mb-7 sm:mb-8 flex items-center gap-4 min-w-0">
              <div className="bg-[var(--accent)] p-3 rounded-xl shrink-0 text-white">
                <CupSoda size={22} />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-[var(--text-primary)]">
                  Six Core Capacities: 50 ml to 250 ml
                </p>
                <p className="text-[var(--text-secondary)] text-sm">
                  Available for bulk orders alongside custom branded printing
                  enquiries
                </p>
              </div>
            </div>

            <div className="w-full flex flex-wrap gap-y-3.5 gap-x-4 mb-8 sm:mb-9">
              {POINTS.map((point) => (
                <div
                  key={point}
                  className="w-full sm:w-[calc(50%-0.5rem)] min-w-0 flex items-center gap-2.5"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[var(--accent)] shrink-0"
                  />
                  <span className="font-medium text-[var(--text-primary)] text-sm">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 w-full sm:w-auto">
              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold px-6 py-3.5 rounded-xl transition-colors group text-sm tracking-wide uppercase"
              >
                <span>Know More About Us</span>
                <ArrowRight
                  size={18}
                  className="transform group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
              >
                Contact Factory Desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
