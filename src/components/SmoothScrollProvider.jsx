'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function SmoothScrollProvider({ navbar, children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const heroItems = gsap.utils.toArray('[data-hero-stagger]');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }

      const revealEls = gsap.utils.toArray('[data-reveal]');
      if (revealEls.length > 0) {
        ScrollTrigger.batch(revealEls, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 16,
              opacity: 0,
              duration: 0.5,
              stagger: 0.07,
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
          duration: 0.45,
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

    return () => {
      ctx.revert();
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
