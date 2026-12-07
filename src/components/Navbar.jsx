'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, MessageSquare, X } from 'lucide-react';
import { BULK_QUOTE_WHATSAPP_URL } from '@/data/catalog';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Products', href: '/products' },
  { name: 'Facility', href: '/facility' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname() || '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isHome = pathname === '/';
  const useLightSurface = !isHome || isScrolled || isMobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header>
      <nav
        aria-label="Primary Navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          useLightSurface
            ? 'bg-white/95 backdrop-blur-md border-b border-[var(--border)] shadow-sm py-2.5'
            : 'bg-gradient-to-b from-black/60 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-4 min-w-0">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2.5 shrink-0 min-w-0 group"
            >
              <div className="flex items-center leading-none">
                <span
                  className={`text-3xl sm:text-4xl font-normal font-pacifico tracking-tight transition-colors ${
                    useLightSurface ? 'text-[var(--accent)]' : 'text-emerald-300'
                  }`}
                  style={{ fontFamily: 'var(--font-pacifico)' }}
                >
                  LA
                </span>
                <div className="flex flex-col ml-2.5 border-l border-stone-300/60 pl-2.5">
                  <span
                    className={`text-sm font-extrabold tracking-[0.14em] uppercase leading-none transition-colors ${
                      useLightSurface ? 'text-[var(--text-primary)]' : 'text-white'
                    }`}
                  >
                    Laalji
                  </span>
                  <span
                    className={`text-[10px] font-bold tracking-[0.18em] uppercase leading-tight mt-0.5 ${
                      useLightSurface ? 'text-[var(--accent)]' : 'text-emerald-200'
                    }`}
                  >
                    Associates
                  </span>
                </div>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-7 min-w-0">
              <ul className="flex items-center gap-6 list-none p-0 m-0">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.href);

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`text-sm font-semibold tracking-wide transition-colors whitespace-nowrap pb-1 border-b-2 ${
                          useLightSurface
                            ? isActive
                              ? 'text-[var(--accent)] border-[var(--accent)]'
                              : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--accent)]'
                            : isActive
                              ? 'text-white border-emerald-300'
                              : 'text-white/90 border-transparent hover:text-white'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <a
                href={BULK_QUOTE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-5 py-2.5 rounded-xl font-bold transition-colors shadow-sm text-xs tracking-wider uppercase whitespace-nowrap shrink-0"
              >
                <MessageSquare size={15} aria-hidden="true" />
                <span>Request Bulk Quote</span>
              </a>
            </div>

            <div className="md:hidden flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className={`p-2 rounded-lg transition-colors ${
                  useLightSurface ? 'text-[var(--text-primary)]' : 'text-white'
                }`}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white fixed inset-x-0 top-[62px] h-[calc(100dvh-62px)] overflow-y-auto px-6 py-8 border-t border-[var(--border)] flex flex-col justify-between">
            <ul className="flex flex-col gap-4 text-center pt-4 list-none p-0 m-0">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-2xl font-bold transition-colors block py-1.5 rounded-xl ${
                        isActive
                          ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'text-[var(--text-primary)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="pb-6 pt-8 flex justify-center">
              <a
                href={BULK_QUOTE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full max-w-sm inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm px-6 py-4 rounded-xl font-bold shadow-md uppercase tracking-wide"
              >
                <MessageSquare size={18} aria-hidden="true" />
                <span>Request Bulk Quote on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
