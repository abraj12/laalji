import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items, darkOnMobile = false }) {
  const listColor = darkOnMobile
    ? 'text-stone-300 lg:text-[var(--text-secondary)]'
    : 'text-[var(--text-secondary)]';
  const activeColor = darkOnMobile
    ? 'text-white lg:text-[var(--text-primary)]'
    : 'text-[var(--text-primary)]';
  const linkHover = darkOnMobile
    ? 'hover:text-emerald-300 lg:hover:text-[var(--accent)]'
    : 'hover:text-[var(--accent)]';

  return (
    <nav aria-label="Breadcrumb" className="mb-4 sm:mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm list-none p-0 m-0 ${listColor}`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.name} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  size={14}
                  className={
                    darkOnMobile
                      ? 'text-stone-400 shrink-0'
                      : 'text-stone-400 shrink-0'
                  }
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-semibold ${activeColor}`}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`${linkHover} transition-colors font-medium`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
