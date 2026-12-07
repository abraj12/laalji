import Image from 'next/image';
import Breadcrumbs from '@/components/Breadcrumbs';

/**
 * Shared Server Component hero for inner pages.
 * On mobile viewports (< lg), renders `heroImage` behind the text with a dark
 * gradient scrim instead of stacking a separate image block underneath.
 */
export default function PageHero({
  breadcrumbs,
  title,
  description,
  heroImage,
  children,
}) {
  const hasHeroImage = Boolean(heroImage);

  return (
    <section
      className={`relative isolate overflow-hidden py-12 sm:py-16 border-b border-[var(--border)] ${
        hasHeroImage
          ? 'bg-[#0e1914] lg:bg-[var(--surface)]'
          : 'bg-[var(--surface)]'
      }`}
    >
      {hasHeroImage && (
        <div
          className="lg:hidden absolute inset-0 -z-10 pointer-events-none"
          aria-hidden="true"
        >
          <Image
            src={heroImage.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a130f]/92 via-[#0f1c16]/84 to-[#142d22]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/35" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} darkOnMobile={hasHeroImage} />

        <div
          className={
            hasHeroImage
              ? 'flex flex-col lg:flex-row items-center gap-10 lg:gap-14'
              : 'max-w-3xl'
          }
        >
          <div className={hasHeroImage ? 'w-full lg:w-1/2 min-w-0' : 'w-full'}>
            <h1
              className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.12] mb-4 ${
                hasHeroImage
                  ? 'text-white lg:text-[var(--text-primary)]'
                  : 'text-[var(--text-primary)]'
              }`}
            >
              {title}
            </h1>
            <p
              className={`text-base sm:text-lg leading-relaxed ${
                hasHeroImage
                  ? 'text-stone-200 lg:text-[var(--text-secondary)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {description}
            </p>
            {children && <div className="mt-6">{children}</div>}
          </div>

          {hasHeroImage && (
            <div className="hidden lg:block w-full lg:w-1/2 min-w-0">
              <div className="rounded-[var(--radius-card)] overflow-hidden border border-[var(--border)] bg-[var(--catalogue-bg)] shadow-[var(--shadow-card)]">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  width={heroImage.width}
                  height={heroImage.height}
                  loading="eager"
                  sizes="(max-width: 1024px) 0px, 48vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
