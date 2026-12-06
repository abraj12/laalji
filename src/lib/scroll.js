import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

export function scrollToSection(href) {
  if (typeof window === 'undefined') return;

  gsap.registerPlugin(ScrollSmoother, ScrollToPlugin);
  const smoother = ScrollSmoother.get();

  if (!href || href === '#home' || href === '#top') {
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      gsap.to(window, { duration: 0.85, scrollTo: 0, ease: 'power3.out' });
    }
    return;
  }

  const target = document.querySelector(href);
  if (!target) return;

  if (smoother) {
    smoother.scrollTo(target, true, 'top 76px');
  } else {
    gsap.to(window, {
      duration: 0.85,
      scrollTo: { y: target, offsetY: 76 },
      ease: 'power3.out',
    });
  }
}
