'use client';

import Image from 'next/image';
import { ArrowRight, Award, Factory, Phone } from 'lucide-react';
import { PHONE_RAW } from '@/data/catalog';
import { scrollToSection } from '@/lib/scroll';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-24 pb-20 sm:pt-28 sm:pb-24 overflow-hidden z-0"
    >
      {/* Factory Background */}
      <div className="absolute inset-0 z-[-2]">
        <Image
          src="/factory_hero_bg.png"
          alt="Laalji Associates automated paper cup manufacturing factory in Gorakhpur"
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover"
        />
      </div>

      {/* Editorial dark scrim for legible typography */}
      <div className="absolute inset-0 z-[-1] bg-gradient-to-r from-[#140707]/95 via-[#180808]/86 to-[#450a0a]/60" />
      <div className="absolute inset-0 z-[-1] bg-gradient-to-t from-black/55 via-transparent to-black/35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <div className="flex flex-col items-start max-w-3xl min-w-0">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-white/10 text-red-200 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase border border-white/15 mb-6 sm:mb-7 max-w-full"
          >
            <Factory size={14} className="text-red-400 shrink-0" />
            <span className="truncate">Paper Cup Manufacturer — Gorakhpur, UP</span>
          </div>

          <div data-hero-stagger className="w-full min-w-0">
            <h1 className="text-[2.35rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold text-white leading-[0.98] tracking-tight mb-4 break-words">
              LAALJI
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-500 to-orange-300 mt-1">
                ASSOCIATES
              </span>
            </h1>
            <p className="font-mono text-red-200/90 text-xs sm:text-sm font-semibold tracking-[0.2em] sm:tracking-[0.26em] uppercase mb-6 sm:mb-7">
              Industrial Paper Cup Manufacturing • Est. Gorakhpur
            </p>
          </div>

          <p
            data-hero-stagger
            className="text-base sm:text-lg md:text-xl text-stone-200 mb-8 sm:mb-9 max-w-xl leading-relaxed"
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
            className="flex items-center gap-4 bg-[#260b0b]/85 border border-white/20 rounded-2xl px-4 sm:px-5 py-4 mb-8 sm:mb-9 w-full max-w-md min-w-0"
          >
            <div className="bg-red-600 p-2.5 rounded-xl shrink-0 text-white">
              <Award size={22} />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-amber-300 text-[11px] font-semibold tracking-[0.16em] uppercase">
                Highest Selling Product
              </p>
              <p className="text-white text-lg sm:text-2xl font-bold leading-tight mt-0.5">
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
            className="flex flex-col sm:flex-row flex-wrap gap-3.5 sm:gap-4 w-full sm:w-auto"
          >
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#products');
              }}
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-brand-red hover:bg-brand-red-dark text-white px-7 py-4 rounded-xl font-bold text-base transition-colors shadow-lg shadow-red-950/40 tracking-wide group"
            >
              View All Cup Sizes
              <ArrowRight
                size={19}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href={`tel:${PHONE_RAW}`}
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-7 py-4 rounded-xl font-bold text-base transition-colors font-mono"
            >
              <Phone size={18} className="text-red-400 shrink-0" />
              <span>+91 {PHONE_RAW}</span>
            </a>
          </div>

          {/* Key Capacity Metrics (Flex container) */}
          <dl
            data-hero-stagger
            className="mt-12 sm:mt-14 w-full flex flex-wrap gap-x-8 gap-y-5 border-t border-white/15 pt-8 max-w-xl"
          >
            <div className="flex-1 min-w-[96px]">
              <dt className="text-stone-400 text-[11px] uppercase tracking-[0.16em] font-semibold">
                Annual Output
              </dt>
              <dd className="font-mono text-red-400 font-bold text-2xl sm:text-3xl mt-1">
                100M+
              </dd>
            </div>
            <div className="flex-1 min-w-[96px]">
              <dt className="text-stone-400 text-[11px] uppercase tracking-[0.16em] font-semibold">
                Standard Sizes
              </dt>
              <dd className="font-mono text-white font-bold text-2xl sm:text-3xl mt-1">
                6 Sizes
              </dd>
            </div>
            <div className="flex-1 min-w-[96px]">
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
          className="relative block w-full h-[48px] sm:h-[64px] md:h-[84px]"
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
