'use client';

import Image from 'next/image';
import { ArrowRight, Award, Factory, Phone } from 'lucide-react';
import { PHONE_RAW } from '@/data/catalog';
import { scrollToSection } from '@/lib/scroll';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden z-0"
    >
      {/* Factory Background with subtle GSAP ScrollSmoother parallax */}
      <div className="absolute inset-0 z-[-2]" data-speed="0.88">
        <Image
          src="/factory_hero_bg.png"
          alt="Laalji Associates automated paper cup manufacturing factory in Gorakhpur"
          fill
          priority
          className="object-cover scale-105"
        />
      </div>

      {/* Editorial dark scrim for legible typography */}
      <div className="absolute inset-0 z-[-1] bg-gradient-to-r from-[#140707]/95 via-[#180808]/85 to-[#450a0a]/55" />
      <div className="absolute inset-0 z-[-1] bg-gradient-to-t from-black/50 via-transparent to-black/35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <div className="max-w-3xl">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2.5 py-1.5 px-3.5 rounded-full bg-white/10 text-red-200 text-xs font-semibold tracking-[0.16em] uppercase border border-white/15 backdrop-blur-sm mb-7"
          >
            <Factory size={14} className="text-red-400" />
            <span>Paper Cup Manufacturer — Gorakhpur, UP</span>
          </div>

          <div data-hero-stagger>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold text-white leading-[0.95] tracking-tight mb-4">
              LAALJI
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-500 to-orange-300 mt-1">
                ASSOCIATES
              </span>
            </h1>
            <p className="font-mono text-red-200/90 text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase mb-7">
              Industrial Paper Cup Manufacturing • Est. Gorakhpur
            </p>
          </div>

          <p
            data-hero-stagger
            className="text-base sm:text-lg md:text-xl text-stone-200 mb-9 max-w-xl leading-relaxed"
          >
            Gorakhpur&apos;s trusted paper cup factory supplying tea stalls,
            hotels, caterers, and wholesale distributors across Uttar Pradesh
            with{' '}
            <strong className="text-white font-semibold">
              food-grade disposable paper cups
            </strong>{' '}
            at factory-direct pricing.
          </p>

          {/* 80ml Flagship Highlight */}
          <div
            data-hero-stagger
            className="flex items-center gap-4 bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl px-5 py-4 mb-9 max-w-md"
          >
            <div className="bg-red-600 p-2.5 rounded-xl shrink-0 text-white">
              <Award size={24} />
            </div>
            <div>
              <p className="font-mono text-amber-300 text-[11px] font-semibold tracking-[0.18em] uppercase">
                Highest Selling Product
              </p>
              <p className="text-white text-xl sm:text-2xl font-bold leading-tight mt-0.5">
                80 ML Chai / Tea Cup
              </p>
              <p className="text-stone-300 text-xs mt-0.5">
                Daily staple across tea stalls, cafés, and bulk caterers
              </p>
            </div>
          </div>

          {/* Primary Actions */}
          <div
            data-hero-stagger
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#products');
              }}
              className="inline-flex justify-center items-center gap-2.5 bg-brand-red hover:bg-brand-red-dark text-white px-7 py-4 rounded-xl font-bold text-base transition-colors shadow-lg shadow-red-950/40 tracking-wide group"
            >
              View All Cup Sizes
              <ArrowRight
                size={19}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href={`tel:${PHONE_RAW}`}
              className="inline-flex justify-center items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/25 px-7 py-4 rounded-xl font-bold text-base transition-colors font-mono"
            >
              <Phone size={18} className="text-red-400" />
              +91 {PHONE_RAW}
            </a>
          </div>

          {/* Key Capacity Metrics */}
          <dl
            data-hero-stagger
            className="mt-14 grid grid-cols-3 gap-6 border-t border-white/15 pt-8 max-w-lg"
          >
            <div>
              <dt className="text-stone-400 text-[11px] uppercase tracking-[0.16em] font-semibold">
                Annual Output
              </dt>
              <dd className="font-mono text-red-400 font-bold text-2xl sm:text-3xl mt-1">
                100M+
              </dd>
            </div>
            <div>
              <dt className="text-stone-400 text-[11px] uppercase tracking-[0.16em] font-semibold">
                Standard Sizes
              </dt>
              <dd className="font-mono text-white font-bold text-2xl sm:text-3xl mt-1">
                6 Sizes
              </dd>
            </div>
            <div>
              <dt className="text-stone-400 text-[11px] uppercase tracking-[0.16em] font-semibold">
                Direct Dispatch
              </dt>
              <dd className="font-mono text-amber-300 font-bold text-2xl sm:text-3xl mt-1">
                Bulk Ready
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Clean angled divider */}
      <div className="absolute bottom-[-1px] left-0 right-0 w-full overflow-hidden leading-[0] z-[1]">
        <svg
          className="relative block w-full h-[56px] md:h-[84px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M1200 120L0 120L0 0L1200 120Z" className="fill-[#f8faf5]" />
        </svg>
      </div>
    </section>
  );
}
