import { ChevronDown } from 'lucide-react';

/**
 * Zero-JS native HTML details/summary accordion for wholesale ordering FAQs.
 */
export default function FaqSection({
  title = 'Wholesale Ordering Questions',
  faqs,
  bgClass = 'bg-[var(--surface)]',
}) {
  return (
    <section
      className={`py-14 sm:py-18 ${bgClass} border-t border-[var(--border)]`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mb-8">
          {title}
        </h2>

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group bg-[var(--catalogue-bg)] rounded-2xl border border-[var(--border)] px-5 py-4 open:bg-[var(--surface)] open:shadow-sm transition-colors"
            >
              <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[var(--text-primary)]">
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  className="text-[var(--accent)] shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
