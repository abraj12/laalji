import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

export function scrollToSection(href) {
  if (typeof window === 'undefined') return;

  gsap.registerPlugin(ScrollToPlugin);

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (!href || href === '#home' || href === '#top') {
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
      return;
    }

    gsap.to(window, {
      duration: 0.72,
      scrollTo: { y: 0, autoKill: true },
      ease: 'power3.out',
      overwrite: 'auto',
    });
    return;
  }

  const target = document.querySelector(href);
  if (!target) return;

  if (prefersReducedMotion) {
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo(0, Math.max(0, top));
    return;
  }

  gsap.to(window, {
    duration: 0.72,
    scrollTo: { y: target, offsetY: 72, autoKill: true },
    ease: 'power3.out',
    overwrite: 'auto',
  });
}
