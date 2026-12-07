'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import {
  BULK_QUOTE_WHATSAPP_URL,
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/data/catalog';
import { scrollToSection } from '@/lib/scroll';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Products', href: '/products' },
  { label: 'Manufacturing Facility', href: '/facility' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Footer() {
  const pathname = usePathname() || '/';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 text-stone-300 pt-14 sm:pt-16 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-10 lg:gap-12 mb-12">
          {/* Brand Summary */}
          <div className="w-full lg:w-1/2 min-w-0 flex flex-col items-start">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="flex flex-col items-start leading-none">
                <span
                  className="text-4xl font-normal text-emerald-400 font-pacifico tracking-tight"
                  style={{ fontFamily: 'var(--font-pacifico)' }}
                >
                  Laalji
                </span>
                <span className="text-[10px] text-stone-300 font-bold tracking-[0.22em] uppercase mt-1">
                  Associates
                </span>
              </div>
            </Link>
            <p className="text-stone-400 mb-5 max-w-md leading-relaxed text-sm">
              Paper cup and disposable paper glass manufacturer in Gorakhpur,
              Uttar Pradesh, India, supplying 50 ml to 250 ml capacities for
              tea, coffee, catering, and wholesale trade.
            </p>
            <a
              href={BULK_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#1f6b4f]/30 hover:bg-[#1f6b4f]/50 transition-colors border border-[#1f6b4f]/60 rounded-xl px-4 py-3.5 max-w-sm w-full sm:w-auto"
            >
              <MessageSquare
                size={18}
                className="text-emerald-300 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-emerald-300 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Wholesale Enquiries
                </p>
                <p className="text-white font-bold text-sm sm:text-base">
                  Request a Bulk Quote via WhatsApp
                </p>
              </div>
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="w-full sm:w-[calc(50%-1.25rem)] lg:w-1/4 min-w-0">
            <h4 className="text-white font-bold text-base mb-5">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-sm list-none p-0 m-0">
              {QUICK_LINKS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`transition-colors ${
                        isActive
                          ? 'text-emerald-300 font-semibold'
                          : 'hover:text-emerald-300'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Factory Address */}
          <div className="w-full sm:w-[calc(50%-1.25rem)] lg:w-1/4 min-w-0">
            <h4 className="text-white font-bold text-base mb-5">
              Factory Address
            </h4>
            <ul className="flex flex-col gap-4 text-sm list-none p-0 m-0">
              <li className="flex items-start gap-2.5 min-w-0">
                <MapPin
                  size={16}
                  className="text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {BUSINESS_NAME}
                  <br />
                  Paper Cup Manufacturing
                  <br />
                  {BUSINESS_ADDRESS.streetAddress}
                  <br />
                  {BUSINESS_ADDRESS.addressLocality},{' '}
                  {BUSINESS_ADDRESS.addressRegion} —{' '}
                  {BUSINESS_ADDRESS.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Phone
                  size={16}
                  className="text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={PHONE_HREF}
                  className="font-mono hover:text-emerald-300 transition-colors font-semibold"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Mail
                  size={16}
                  className="text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={EMAIL_HREF}
                  className="hover:text-emerald-300 transition-colors break-all"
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
            &copy; {currentYear} {BUSINESS_NAME} — Paper Cup Manufacturing,{' '}
            {BUSINESS_ADDRESS.addressLocality}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection('#top')}
            className="bg-[#1f6b4f] hover:bg-[#18563f] text-white p-3 rounded-full transition-colors flex items-center justify-center shadow-md shrink-0"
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
              className="text-white hover:text-emerald-300 font-semibold underline decoration-stone-600 underline-offset-4 transition-colors"
            >
              ALGIONS AI LABS PRIVATE LIMITED
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
