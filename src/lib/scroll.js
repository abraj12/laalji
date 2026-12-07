export async function scrollToSection(href) {
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const target =
    href && href !== '#home' && href !== '#top'
      ? document.querySelector(href)
      : null;

  if (href && href !== '#home' && href !== '#top' && !target) {
    return;
  }

  if (prefersReducedMotion) {
    const top = target
      ? Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72)
      : 0;
    window.scrollTo(0, top);
    return;
  }

  const [{ default: gsap }, { ScrollToPlugin }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollToPlugin'),
  ]);
  gsap.registerPlugin(ScrollToPlugin);

  gsap.to(window, {
    duration: 0.72,
    scrollTo: target ? { y: target, offsetY: 72, autoKill: true } : { y: 0, autoKill: true },
    ease: 'power3.out',
    overwrite: 'auto',
  });
}
