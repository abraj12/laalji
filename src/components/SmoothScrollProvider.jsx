'use client';

import { useEffect, useRef } from 'react';

export default function SmoothScrollProvider({ navbar, children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    let cancelled = false;
    let ctx;

    const initScrollAnimations = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);

      if (cancelled || !rootRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const revealEls = gsap.utils.toArray('[data-reveal]');
        if (revealEls.length > 0) {
          ScrollTrigger.batch(revealEls, {
            start: 'top 90%',
            once: true,
            onEnter: (batch) =>
              gsap.from(batch, {
                y: 16,
                opacity: 0,
                duration: 0.45,
                stagger: 0.06,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              }),
          });
        }

        gsap.utils.toArray('[data-stagger-group]').forEach((group) => {
          const items = group.querySelectorAll('[data-stagger-item]');
          if (items.length === 0) return;

          gsap.from(items, {
            y: 14,
            opacity: 0,
            duration: 0.42,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 90%',
              once: true,
            },
          });
        });
      }, rootRef);
    };

    initScrollAnimations();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen flex flex-col font-inter bg-brand-bg overflow-x-clip"
    >
      {navbar}
      <div className="min-h-screen flex flex-col flex-1 min-w-0">{children}</div>
    </div>
  );
}
