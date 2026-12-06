'use client';

import Image from 'next/image';
import {
  ArrowUpRight,
  Award,
  Check,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import {
  CUSTOM_QUOTE_WHATSAPP_URL,
  PRODUCTS,
  buildWhatsAppUrl,
} from '@/data/catalog';

export default function Products() {
  const topProduct = PRODUCTS.find((p) => p.isTop) ?? PRODUCTS[1];
  const topProductWaUrl = buildWhatsAppUrl(topProduct.whatsappMessage);

  return (
    <section
      id="products"
      className="py-16 sm:py-24 bg-[#f8faf5] border-t border-stone-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-block font-mono text-brand-red font-semibold text-xs tracking-[0.2em] uppercase mb-3">
            Product Catalogue
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 mb-4">
            Paper Cup Sizes We Manufacture
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            From classic 50 ml tasting cups to 250 ml cold beverage cups — select
            any size below to order or request wholesale rates directly on
            WhatsApp.
          </p>
        </div>

        {/* 80 ML Flagship Highlight */}
        <div data-reveal className="mb-10 sm:mb-14">
          <div className="bg-gradient-to-br from-[#7f1d1d] via-[#991b1b] to-[#450a0a] rounded-3xl p-6 md:p-10 text-white shadow-xl border border-red-800/60 flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="shrink-0 relative w-40 h-40 sm:w-44 sm:h-44 md:w-52 md:h-52 bg-white/10 rounded-2xl p-4 border border-white/15">
              <Image
                src={topProduct.img}
                alt="80ml Tea Cup — Highest Selling Paper Cup at Laalji Associates"
                fill
                sizes="(max-width: 768px) 176px, 208px"
                className="object-contain p-3 drop-shadow-xl"
              />
            </div>

            <div className="flex-1 min-w-0 text-center md:text-left flex flex-col items-center md:items-start">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3.5 py-1 rounded-full text-amber-300 font-mono text-xs font-semibold tracking-[0.16em] uppercase mb-3">
                <Award size={14} className="shrink-0" />
                <span>Highest Selling Product</span>
              </div>
              <h3 className="text-white text-4xl md:text-6xl font-extrabold tracking-tight mb-1">
                80 ML
              </h3>
              <p className="text-red-200 text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
                Classic Tea / Chai Paper Cup
              </p>
              <p className="text-stone-200 text-base sm:text-lg max-w-xl leading-relaxed mb-6">
                Our flagship 80 ml paper cup engineered for hot chai service —
                trusted daily by tea stalls, canteens, offices, and bulk
                distributors across Gorakhpur and surrounding districts.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 justify-center md:justify-start mb-7">
                {['Food Grade Paper', 'Leak Proof Seam', 'Wholesale Cartons'].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1.5 bg-white/10 text-white px-3.5 py-1.5 rounded-full text-xs font-semibold border border-white/15"
                    >
                      <Check size={13} className="text-amber-300 shrink-0" />
                      {badge}
                    </span>
                  )
                )}
              </div>

              <a
                href={topProductWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-6 py-3.5 rounded-xl transition-colors shadow-lg text-sm tracking-wide"
              >
                <MessageSquare size={18} className="shrink-0" />
                <span>Order 80 ML on WhatsApp</span>
                <ArrowUpRight size={17} className="shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* All Products Flex Grid with Per-Product WhatsApp Redirect */}
        <div
          data-stagger-group
          className="flex flex-wrap gap-6 mb-12 sm:mb-14"
        >
          {PRODUCTS.map((product) => {
            const productWaUrl = buildWhatsAppUrl(product.whatsappMessage);
            return (
              <article
                key={product.id}
                data-stagger-item
                className={`w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] min-w-0 bg-white rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 border ${
                  product.isTop
                    ? 'border-brand-red ring-2 ring-red-600/15 shadow-md'
                    : 'border-stone-200 hover:border-stone-300 shadow-sm hover:shadow-md'
                } group relative`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">
                      {product.spec}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shrink-0 ${
                        product.isTop
                          ? 'bg-red-50 text-brand-red border border-red-200'
                          : 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      {product.tag}
                    </span>
                  </div>

                  <div className="w-full aspect-square overflow-hidden rounded-xl mb-5 bg-[#f8faf5] border border-stone-200/70 flex items-center justify-center p-5">
                    <div className="relative w-full h-full">
                      <Image
                        src={product.img}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 84vw, (max-width: 1024px) 42vw, 26vw"
                        className="object-contain transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  <h3
                    className={`font-mono text-2xl sm:text-3xl font-bold mb-2 ${
                      product.isTop ? 'text-brand-red' : 'text-stone-900'
                    }`}
                  >
                    {product.size}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-6 min-h-[44px]">
                    {product.desc}
                  </p>
                </div>

                <a
                  href={productWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Order ${product.size} paper cup on WhatsApp`}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-colors ${
                    product.isTop
                      ? 'bg-brand-red hover:bg-brand-red-dark text-white'
                      : 'bg-stone-900 hover:bg-[#25D366] text-white'
                  }`}
                >
                  <MessageSquare size={16} className="shrink-0" />
                  <span>Enquire {product.size} on WhatsApp</span>
                  <ArrowUpRight size={15} className="shrink-0" />
                </a>
              </article>
            );
          })}
        </div>

        {/* Custom Printing & Bulk Quote Banner */}
        <div
          data-reveal
          className="bg-stone-900 rounded-3xl p-6 sm:p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 shadow-lg border border-stone-800"
        >
          <div className="flex-1 min-w-0 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 font-mono text-amber-300 text-xs font-semibold tracking-[0.18em] uppercase mb-3">
              <Sparkles size={15} className="shrink-0" />
              <span>Custom Manufacturing</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold mb-3">
              Need Custom Sizes or Branded Logo Printing?
            </h3>
            <p className="text-stone-300 text-base sm:text-lg">
              We manufacture custom-capacity paper cups printed with your{' '}
              <strong className="text-white font-semibold">
                company logo and artwork
              </strong>{' '}
              for cafes, events, and wholesale distribution.
            </p>
          </div>
          <div className="w-full md:w-auto shrink-0">
            <a
              href={CUSTOM_QUOTE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto inline-flex justify-center items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-7 py-4 rounded-xl font-bold text-base transition-colors shadow-lg"
            >
              <MessageSquare size={18} className="shrink-0" />
              <span>Get Custom Quote</span>
              <ArrowUpRight size={17} className="shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
