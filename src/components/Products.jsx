'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  BULK_QUOTE_WHATSAPP_URL,
  CUSTOM_QUOTE_WHATSAPP_URL,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  PRODUCTS,
  buildWhatsAppUrl,
} from '@/data/catalog';

export default function Products() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-16 sm:py-24 bg-[var(--catalogue-bg)] border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          data-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 pb-8 border-b border-[var(--border)]"
        >
          <div className="max-w-2xl min-w-0">
            <p className="font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-3">
              OUR PRODUCTS
            </p>
            <h2
              id="products-heading"
              className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold text-[var(--text-primary)] leading-[1.12] mb-3"
            >
              Paper Cups for Every Serving Need
            </h2>
            <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
              Our catalogue covers six cup capacities from 50 ml to 250 ml for
              tea, coffee, catering, and cold beverage service. Contact us for
              wholesale pricing and bulk quantities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--surface)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-5 py-3.5 rounded-xl text-sm transition-colors"
            >
              <span>View All Products</span>
              <ArrowRight size={16} className="shrink-0" />
            </Link>
            <a
              href={BULK_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors shadow-sm"
            >
              <MessageSquare size={17} className="shrink-0" />
              <span>Request a Bulk Quote</span>
              <ArrowUpRight size={16} className="shrink-0" />
            </a>
          </div>
        </div>

        {/* Responsive Product Flex Catalogue */}
        <ul
          data-stagger-group
          className="flex flex-wrap gap-6 mb-10 sm:mb-12 list-none p-0 m-0"
        >
          {PRODUCTS.map((product) => {
            const productWaUrl = buildWhatsAppUrl(product.whatsappMessage);
            return (
              <li
                key={product.id}
                data-stagger-item
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] min-w-0 flex"
              >
                <article
                  id={product.id}
                  className="w-full bg-[var(--surface)] rounded-[var(--radius-card)] p-5 sm:p-6 flex flex-col justify-between border border-[var(--border)] shadow-[var(--shadow-card)] hover:border-[#c9d3cc] transition-all duration-200 group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-xs font-semibold tracking-wide">
                        {product.size}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-secondary)]">
                        {product.spec}
                      </span>
                    </div>

                    <div className="w-full aspect-[4/3] overflow-hidden rounded-xl mb-5 bg-[var(--catalogue-bg)] border border-[var(--border)] flex items-center justify-center p-4">
                      <div className="relative w-full h-full">
                        <Image
                          src={product.img}
                          alt={product.alt}
                          fill
                          sizes="(max-width: 640px) 84vw, (max-width: 1024px) 42vw, 26vw"
                          className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug mb-2">
                      {product.name}
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 line-clamp-3">
                      {product.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex flex-col gap-2">
                    <a
                      href={productWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Request quote for ${product.name} on WhatsApp`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-colors"
                    >
                      <MessageSquare size={16} className="shrink-0" />
                      <span>Enquire on WhatsApp</span>
                      <ArrowUpRight size={15} className="shrink-0" />
                    </a>
                    <Link
                      href={`/products#${product.id}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
                    >
                      <span>View {product.size} Details</span>
                      <ArrowRight size={13} className="shrink-0" />
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {/* Light-Theme Wholesale & Custom Enquiry Bar */}
        <div
          data-reveal
          className="bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-8 border border-[var(--border)] shadow-[var(--shadow-card)] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="flex-1 min-w-0 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[var(--accent)] text-xs font-semibold tracking-[0.16em] uppercase mb-2">
              <Sparkles size={14} className="shrink-0" />
              <span>Bulk &amp; Custom Printing</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2">
              Need Custom Sizes or Branded Cup Printing?
            </h3>
            <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
              Reach our Gorakhpur sales desk for wholesale quotations, custom
              capacities, or branded print enquiries via WhatsApp, phone, or
              email.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={CUSTOM_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
            >
              <MessageSquare size={16} className="shrink-0" />
              <span>WhatsApp Quote</span>
              <ArrowUpRight size={15} className="shrink-0" />
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex justify-center items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] px-5 py-3 rounded-xl font-mono font-semibold text-sm transition-colors"
            >
              <Phone size={15} className="text-[var(--accent)] shrink-0" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a
              href={EMAIL_HREF}
              className="inline-flex justify-center items-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] px-5 py-3 rounded-xl font-medium text-sm transition-colors"
            >
              <Mail size={15} className="text-[var(--accent)] shrink-0" />
              <span>{EMAIL_ADDRESS}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
