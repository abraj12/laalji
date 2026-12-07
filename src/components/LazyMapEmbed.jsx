'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { BUSINESS_ADDRESS, BUSINESS_NAME } from '@/data/catalog';

const DEFAULT_MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14251.64547285196!2d83.3768222!3d26.7578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399144365f12e8c5%3A0xe5a3634ed1a83db6!2sRajendra%20Nagar%2C%20Gorakhpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710787000000!5m2!1sen!2sin';

/**
 * Defers mounting the embedded Google Map iframe until the panel approaches the viewport,
 * keeping initial page load lightweight without shifting layout height.
 */
export default function LazyMapEmbed({
  minHeightClass = 'min-h-[340px] sm:min-h-[420px]',
  title = `${BUSINESS_NAME} Location - ${BUSINESS_ADDRESS.addressLocality}, Gorakhpur`,
}) {
  const containerRef = useRef(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || shouldLoadMap) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setShouldLoadMap(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  return (
    <div
      ref={containerRef}
      className={`w-full flex-1 ${minHeightClass} flex bg-[var(--catalogue-bg)]`}
    >
      {shouldLoadMap ? (
        <iframe
          src={DEFAULT_MAP_EMBED_URL}
          className={`w-full flex-1 ${minHeightClass} border-0`}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={title}
        />
      ) : (
        <div className="w-full flex-1 flex flex-col items-center justify-center p-6 text-center gap-3">
          <div className="bg-[var(--accent-soft)] p-3 rounded-xl text-[var(--accent)]">
            <MapPin size={22} aria-hidden="true" />
          </div>
          <div>
            <p className="font-bold text-sm text-[var(--text-primary)]">
              {BUSINESS_NAME} — {BUSINESS_ADDRESS.addressLocality},{' '}
              {BUSINESS_ADDRESS.city}
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {BUSINESS_ADDRESS.streetAddress}, {BUSINESS_ADDRESS.postalCode}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShouldLoadMap(true)}
            className="mt-1 inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Load Interactive Map
          </button>
        </div>
      )}
    </div>
  );
}
