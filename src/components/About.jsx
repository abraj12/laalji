'use client';

import Image from 'next/image';
import { ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { scrollToSection } from '@/lib/scroll';

const POINTS = [
  'Hygienic Automated Manufacturing',
  'Bulk Orders Welcomed',
  'Factory-Direct Pricing',
  'Fast & Reliable Delivery',
  'FSSAI Compliant Cups',
  'Custom Printing Available',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white border-t border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Local Factory & Product Grid */}
          <div data-reveal className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden w-full h-52 shadow-md border border-stone-200">
                <Image
                  src="/red_yellow_green_paper_cups_1773856760723.png"
                  alt="Assorted printed disposable paper cups manufactured by Laalji Associates"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden w-full h-64 shadow-md border border-stone-200">
                <Image
                  src="/stack_of_red_tea_cups_1773856775041.png"
                  alt="Stacked 80ml red chai paper cups ready for wholesale dispatch"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-10">
              <div className="relative rounded-2xl overflow-hidden w-full h-64 shadow-md border border-stone-200">
                <Image
                  src="/paper_cup_machine_1_1773857554013.png"
                  alt="Automated paper cup forming machine inside Gorakhpur factory"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden w-full h-52 shadow-md border border-stone-200">
                <Image
                  src="/paper_cup_machine_2_1773857569696.png"
                  alt="High-speed paper cup production line at Laalji Associates"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Editorial Content */}
          <div data-reveal>
            <span className="inline-block font-mono text-brand-red font-semibold text-xs tracking-[0.2em] uppercase mb-3">
              About The Factory
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-stone-900 mb-6 leading-[1.1]">
              Gorakhpur&apos;s Trusted
              <span className="block text-brand-red">Paper Cup Factory</span>
            </h2>
            <p className="text-stone-600 text-base sm:text-lg mb-5 leading-relaxed">
              <strong className="text-stone-900 font-semibold">
                LAA LJI Associates
              </strong>{' '}
              is an established paper glass manufacturing facility located at
              Dwarikapuri Colony, Rajendra Nagar, Gorakhpur. We produce durable,
              food-safe disposable paper cups across multiple capacities for
              daily commercial use.
            </p>
            <p className="text-stone-600 text-base sm:text-lg mb-8 leading-relaxed">
              Our cups are trusted by{' '}
              <strong className="text-stone-800 font-semibold">
                tea stalls, restaurants, hotels, event organizers, catering
                services, and wholesale distributors
              </strong>{' '}
              for consistent wall thickness, hygienic finish, and timely
              delivery.
            </p>

            <div className="bg-red-50/70 border border-red-200 rounded-2xl p-4 mb-8 flex items-center gap-4">
              <div className="bg-brand-red p-3 rounded-xl shrink-0 text-white">
                <Award size={24} />
              </div>
              <div>
                <p className="font-bold text-stone-900">
                  Highest Selling: 80 ML Tea Cup
                </p>
                <p className="text-stone-600 text-sm">
                  Our signature chai cup manufactured daily at our Gorakhpur
                  plant
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-9">
              {POINTS.map((point) => (
                <div key={point} className="flex items-center gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="text-brand-red shrink-0"
                  />
                  <span className="font-medium text-stone-800 text-sm">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="inline-flex items-center gap-2.5 bg-stone-900 hover:bg-brand-red text-white font-bold px-6 py-3.5 rounded-xl transition-colors group text-sm tracking-wide uppercase"
            >
              Contact Factory Desk
              <ArrowRight
                size={18}
                className="transform group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
