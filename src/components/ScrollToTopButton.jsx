'use client';

import { ArrowUp } from 'lucide-react';
import { scrollToSection } from '@/lib/scroll';

/**
 * Interactive scroll-to-top button rendered inside the Server Component Footer.
 */
export default function ScrollToTopButton() {
  return (
    <button
      type="button"
      onClick={() => scrollToSection('#top')}
      className="bg-[#1f6b4f] hover:bg-[#18563f] text-white p-3 rounded-full transition-colors flex items-center justify-center shadow-md shrink-0"
      aria-label="Scroll to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
