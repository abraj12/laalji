'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Footer navigation list with active-route highlighting via Next.js usePathname.
 */
export default function FooterQuickLinks({ links }) {
  const pathname = usePathname() || '/';

  return (
    <ul className="flex flex-col gap-3 text-sm list-none p-0 m-0">
      {links.map((item) => {
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`transition-colors ${
                isActive
                  ? 'text-emerald-300 font-semibold'
                  : 'hover:text-emerald-300'
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
