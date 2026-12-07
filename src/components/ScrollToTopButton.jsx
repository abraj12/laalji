'use client';

import { ArrowUp } from 'lucide-react';

/**
 * Interactive scroll-to-top button rendered inside the Server Component Footer.
 */
export default function ScrollToTopButton() {
  const handleScrollTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      className="bg-[#1f6b4f] hover:bg-[#18563f] text-white p-3 rounded-full transition-colors flex items-center justify-center shadow-md shrink-0"
      aria-label="Scroll to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
