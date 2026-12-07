'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Deferred ambient factory video leaf inside the Server Component Hero.
 * Waits until after initial paint before attaching the viewport-matched MP4
 * so the background video never delays FCP or LCP.
 */
export default function HeroBackgroundVideo() {
  const videoRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.defaultMuted = true;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const applyVideoSource = (isMobile) => {
      const nextSrc = isMobile ? '/hero-bg-mobile.mp4' : '/hero-bg.mp4';
      const nextPoster = isMobile
        ? '/hero-bg-mobile-poster.jpg'
        : '/hero-bg-poster.jpg';

      if (video.getAttribute('src') !== nextSrc) {
        video.poster = nextPoster;
        video.setAttribute('src', nextSrc);
        video.muted = true;
        video.defaultMuted = true;
        video.load();
      }

      video.play().catch(() => {});
    };

    const startTimer = window.setTimeout(() => {
      applyVideoSource(mobileQuery.matches);
    }, 80);

    const handleChange = (event) => {
      applyVideoSource(event.matches);
    };

    mobileQuery.addEventListener('change', handleChange);
    return () => {
      window.clearTimeout(startTimer);
      mobileQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      onCanPlay={() => setIsReady(true)}
      className={`w-full h-full object-cover transition-opacity duration-500 ${
        isReady ? 'opacity-100' : 'opacity-0'
      }`}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
