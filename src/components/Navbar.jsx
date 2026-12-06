'use client';

import { useEffect, useState } from 'react';
import { Menu, MessageSquare, X } from 'lucide-react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { BULK_QUOTE_WHATSAPP_URL } from '@/data/catalog';
import { scrollToSection } from '@/lib/scroll';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Facility', href: '#facility' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.paused(isMobileMenuOpen);
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header>
      <nav
        aria-label="Primary Navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-sm py-2.5'
            : 'bg-gradient-to-b from-black/55 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2.5 group"
            >
              <div className="flex items-center leading-none">
                <span
                  className="text-3xl sm:text-4xl font-normal text-brand-red font-pacifico tracking-tight"
                  style={{ fontFamily: 'var(--font-pacifico)' }}
                >
                  LA
                </span>
                <div className="flex flex-col ml-2.5 border-l border-stone-300/60 pl-2.5">
                  <span
                    className={`text-sm font-extrabold tracking-[0.14em] uppercase leading-none transition-colors ${
                      isScrolled ? 'text-brand-blue' : 'text-white'
                    }`}
                  >
                    Laalji
                  </span>
                  <span
                    className={`text-[10px] font-bold tracking-[0.18em] uppercase leading-tight mt-0.5 ${
                      isScrolled ? 'text-brand-red' : 'text-red-300'
                    }`}
                  >
                    Associates
                  </span>
                </div>
              </div>
            </a>

            <div className="hidden md:flex items-center space-x-8">
              <ul className="flex space-x-7">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`text-sm font-semibold tracking-wide transition-colors ${
                        isScrolled
                          ? 'text-stone-700 hover:text-brand-red'
                          : 'text-white/90 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={BULK_QUOTE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white px-5 py-2.5 rounded-xl font-bold transition-colors shadow-sm text-xs tracking-wider uppercase"
              >
                <MessageSquare size={15} />
                Get Bulk Quote
              </a>
            </div>

            <div className="md:hidden flex items-center">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-stone-900' : 'text-white'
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
          <div className="md:hidden bg-white/98 backdrop-blur-xl fixed inset-x-0 top-[68px] bottom-0 overflow-y-auto px-6 py-10 border-t border-stone-200">
            <ul className="space-y-6 text-center">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-2xl font-bold text-stone-900 hover:text-brand-red transition-colors block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-6">
                <a
                  href={BULK_QUOTE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-base px-8 py-4 rounded-xl font-bold shadow-lg"
                >
                  <MessageSquare size={18} />
                  GET BULK QUOTE ON WHATSAPP
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
