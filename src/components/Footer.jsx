'use client';

import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import {
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  PHONE_RAW,
  PRODUCTS,
  buildWhatsAppUrl,
} from '@/data/catalog';
import { scrollToSection } from '@/lib/scroll';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Products', href: '#products' },
  { label: 'Manufacturing Facility', href: '#facility' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const flagshipCup = PRODUCTS.find((p) => p.isTop) ?? PRODUCTS[1];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className="bg-stone-950 text-stone-300 pt-14 sm:pt-16 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-10 lg:gap-12 mb-12">
          {/* Brand Summary */}
          <div className="w-full lg:w-1/2 min-w-0 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-5">
              <div className="flex flex-col items-start leading-none">
                <span
                  className="text-4xl font-normal text-red-500 font-pacifico tracking-tight"
                  style={{ fontFamily: 'var(--font-pacifico)' }}
                >
                  Laalji
                </span>
                <span className="text-[10px] text-amber-300 font-bold tracking-[0.22em] uppercase mt-1">
                  Associates
                </span>
              </div>
            </div>
            <p className="text-stone-400 mb-5 max-w-md leading-relaxed text-sm">
              Paper cup manufacturing factory in Gorakhpur supplying hygienic,
              food-grade disposable paper cups for tea stalls, hospitality,
              catering, and wholesale trade across Uttar Pradesh.
            </p>
            <a
              href={buildWhatsAppUrl(flagshipCup.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-red-950/50 hover:bg-red-900/50 transition-colors border border-red-800/60 rounded-xl p-4 max-w-sm w-full sm:w-auto"
            >
              <p className="font-mono text-red-300 text-[11px] font-semibold uppercase tracking-[0.16em] mb-1">
                Highest Selling • Direct Order
              </p>
              <p className="text-white font-bold text-sm sm:text-base">
                80 ML Tea Cup — Order via WhatsApp
              </p>
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="w-full sm:w-[calc(50%-1.25rem)] lg:w-1/4 min-w-0">
            <h4 className="text-white font-bold text-base mb-5">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="hover:text-red-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Factory Address */}
          <div className="w-full sm:w-[calc(50%-1.25rem)] lg:w-1/4 min-w-0">
            <h4 className="text-white font-bold text-base mb-5">
              Factory Address
            </h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-2.5 min-w-0">
                <MapPin size={16} className="text-red-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  LAA LJI ASSOCIATES
                  <br />
                  Paper Cup Manufacturing
                  <br />
                  Dwarikapuri Colony, Rajendra Nagar
                  <br />
                  Gorakhnath Road, Gorakhpur — 273015
                </span>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Phone size={16} className="text-red-400 shrink-0" />
                <a
                  href={`tel:${PHONE_RAW}`}
                  className="font-mono hover:text-red-400 transition-colors font-semibold"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Mail size={16} className="text-red-400 shrink-0" />
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="hover:text-red-400 transition-colors break-all"
                >
                  {EMAIL_ADDRESS}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-800 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-stone-500 text-center md:text-left">
            &copy; {currentYear} LAA LJI Associates — Paper Cup Manufacturing,
            Gorakhpur. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection('#home')}
            className="bg-brand-red hover:bg-brand-red-dark text-white p-3 rounded-full transition-colors flex items-center justify-center shadow-md shrink-0"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

        {/* Centered Bottom Attribution */}
        <div className="border-t border-stone-800/60 mt-6 pt-5 flex justify-center items-center text-center">
          <p className="text-xs sm:text-sm text-stone-400">
            Developed and managed by{' '}
            <a
              href="https://algions.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-red-400 font-semibold underline decoration-stone-600 underline-offset-4 transition-colors"
            >
              ALGIONS AI LABS PRIVATE LIMITED
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
