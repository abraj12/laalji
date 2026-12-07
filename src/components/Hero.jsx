'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, CupSoda, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF } from '@/data/catalog';
import { scrollToSection } from '@/lib/scroll';

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.defaultMuted = true;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      return undefined;
    }

    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const applyVideoSource = (isMobile) => {
      const nextSrc = isMobile ? '/hero-bg-mobile.mp4' : '/hero-bg.mp4';
      const nextPoster = isMobile
        ? '/hero-bg-mobile-poster.jpg'
        : '/hero-bg-poster.jpg';

      if (video.getAttribute('src') !== nextSrc) {
        video.poster = nextPoster;
        video.setAttribute('src', nextSrc);
        video.muted = true;
        video.defaultMuted = true;
        video.load();
      }

      video.play().catch(() => {});
    };

    applyVideoSource(mobileQuery.matches);

    const handleChange = (event) => {
      applyVideoSource(event.matches);
    };

    mobileQuery.addEventListener('change', handleChange);
    return () => {
      mobileQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-24 pb-20 sm:pt-28 sm:pb-24 overflow-hidden z-0"
    >
      {/* Muted, optimized factory background video (right-half crop on mobile) */}
      <div className="absolute inset-0 z-[-2] bg-cover bg-center bg-[url('/hero-bg-mobile-poster.jpg')] md:bg-[url('/hero-bg-poster.jpg')]">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>

      {/* Scrim for legible foreground typography */}
      <div className="absolute inset-0 z-[-1] bg-gradient-to-r from-[#111915]/95 via-[#131d18]/85 to-[#1f6b4f]/45" />
      <div className="absolute inset-0 z-[-1] bg-gradient-to-t from-black/55 via-transparent to-black/35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <div className="flex flex-col items-start max-w-3xl min-w-0">
          <div data-hero-stagger className="w-full min-w-0">
            <h1 className="text-[2.35rem] sm:text-6xl md:text-7xl lg:text-[5rem] font-extrabold text-white leading-[0.98] tracking-tight mb-4 break-words">
              LAALJI
              <span className="block text-emerald-300 mt-1">ASSOCIATES</span>
            </h1>
            <p className="font-mono text-stone-200/90 text-xs sm:text-sm font-semibold tracking-[0.2em] sm:tracking-[0.24em] uppercase mb-6 sm:mb-7">
              Paper Cup &amp; Paper Glass Manufacturing • Gorakhpur
            </p>
          </div>

          <p
            data-hero-stagger
            className="text-base sm:text-lg md:text-xl text-stone-200 mb-8 sm:mb-9 max-w-xl leading-relaxed"
          >
            Paper cup manufacturing unit at Rajendra Nagar, Gorakhpur,
            supplying disposable paper cups in six standard sizes for tea
            stalls, cafés, hotels, caterers, and wholesale buyers.
          </p>

          {/* Core Size Range Highlight */}
          <div
            data-hero-stagger
            className="flex items-center gap-4 bg-[#17211d]/90 border border-white/20 rounded-2xl px-4 sm:px-5 py-4 mb-8 sm:mb-9 w-full max-w-md min-w-0"
          >
            <div className="bg-[#1f6b4f] p-2.5 rounded-xl shrink-0 text-white">
              <CupSoda size={22} />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-emerald-300 text-[11px] font-semibold tracking-[0.16em] uppercase">
                Standard Manufacturing Range
              </p>
              <p className="text-white text-lg sm:text-xl font-bold leading-tight mt-0.5">
                50 ml to 250 ml Paper Cups
              </p>
              <p className="text-stone-300 text-xs mt-0.5">
                Tea, coffee, catering, and cold beverage capacities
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
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-[#1f6b4f] hover:bg-[#18563f] text-white px-7 py-4 rounded-xl font-bold text-base transition-colors shadow-lg tracking-wide group"
            >
              <span>Browse Cup Catalogue</span>
              <ArrowRight
                size={19}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href={PHONE_HREF}
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-7 py-4 rounded-xl font-bold text-base transition-colors font-mono"
            >
              <Phone size={18} className="text-emerald-300 shrink-0" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>

          {/* Verified Summary Metrics */}
          <dl
            data-hero-stagger
            className="mt-12 sm:mt-14 w-full flex flex-wrap gap-x-8 sm:gap-x-12 gap-y-5 border-t border-white/15 pt-8 max-w-2xl"
          >
            <div className="min-w-fit">
              <dt className="text-stone-400 text-[11px] uppercase tracking-[0.16em] font-semibold whitespace-nowrap">
                Capacities
              </dt>
              <dd className="font-mono text-emerald-300 font-bold text-xl sm:text-2xl md:text-3xl mt-1 whitespace-nowrap">
                6 Sizes
              </dd>
            </div>
            <div className="min-w-fit">
              <dt className="text-stone-400 text-[11px] uppercase tracking-[0.16em] font-semibold whitespace-nowrap">
                Cup Range
              </dt>
              <dd className="font-mono text-white font-bold text-xl sm:text-2xl md:text-3xl mt-1 whitespace-nowrap">
                50–250 ml
              </dd>
            </div>
            <div className="min-w-fit">
              <dt className="text-stone-400 text-[11px] uppercase tracking-[0.16em] font-semibold whitespace-nowrap">
                Mon – Sat
              </dt>
              <dd className="font-mono text-stone-100 font-bold text-xl sm:text-2xl md:text-3xl mt-1 whitespace-nowrap">
                8 AM – 7 PM
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Clean angled divider matching catalogue background */}
      <div className="absolute bottom-[-1px] left-0 right-0 w-full overflow-hidden leading-[0] z-[1]">
        <svg
          className="relative block w-full h-[48px] sm:h-[64px] md:h-[84px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M1200 120L0 120L0 0L1200 120Z" className="fill-[#f7f8f6]" />
        </svg>
      </div>
    </section>
  );
}
