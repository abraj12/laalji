'use client';

import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  GENERAL_WHATSAPP_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WORKING_HOURS,
} from '@/data/catalog';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[var(--catalogue-bg)] border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-3">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] mb-4">
            Direct Factory Enquiries
          </h2>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg">
            Ready to request a wholesale quote or discuss custom cup printing?
            Reach out directly via phone, email, or WhatsApp.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-10">
          {/* Contact Details Flex Card */}
          <div
            data-reveal
            className="w-full lg:w-1/2 min-w-0 bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-8 shadow-[var(--shadow-card)] border border-[var(--border)] flex flex-col justify-between"
          >
            <div className="min-w-0">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-7 sm:mb-8">
                Factory Contact Details
              </h3>

              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="bg-[var(--accent-soft)] p-3 rounded-xl text-[var(--accent)] shrink-0 border border-[var(--border)]">
                    <Phone size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[var(--text-primary)] text-sm uppercase tracking-wider mb-1">
                      Phone &amp; WhatsApp
                    </h4>
                    <a
                      href={PHONE_HREF}
                      className="font-mono text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors text-base sm:text-lg font-semibold"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 min-w-0">
                  <div className="bg-[var(--accent-soft)] p-3 rounded-xl text-[var(--accent)] shrink-0 border border-[var(--border)]">
                    <Mail size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[var(--text-primary)] text-sm uppercase tracking-wider mb-1">
                      Email
                    </h4>
                    <a
                      href={EMAIL_HREF}
                      className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors text-base sm:text-lg font-semibold break-all"
                    >
                      {EMAIL_ADDRESS}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 min-w-0">
                  <div className="bg-[var(--accent-soft)] p-3 rounded-xl text-[var(--accent)] shrink-0 border border-[var(--border)]">
                    <MapPin size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[var(--text-primary)] text-sm uppercase tracking-wider mb-1">
                      Factory Address
                    </h4>
                    <address className="not-italic text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed font-medium">
                      <strong className="text-[var(--text-primary)] font-bold">
                        {BUSINESS_NAME}
                      </strong>
                      <br />
                      Paper Cup Manufacturing
                      <br />
                      {BUSINESS_ADDRESS.streetAddress}
                      <br />
                      {BUSINESS_ADDRESS.addressLocality} —{' '}
                      <span className="font-mono">
                        {BUSINESS_ADDRESS.postalCode}
                      </span>
                      <br />
                      <span className="text-sm">
                        {BUSINESS_ADDRESS.addressRegion},{' '}
                        {BUSINESS_ADDRESS.countryName}
                      </span>
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4 min-w-0">
                  <div className="bg-[var(--accent-soft)] p-3 rounded-xl text-[var(--accent)] shrink-0 border border-[var(--border)]">
                    <Clock size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-[var(--text-primary)] text-sm uppercase tracking-wider mb-1">
                      Working Hours
                    </h4>
                    <p className="text-[var(--text-primary)] text-sm sm:text-base">
                      {WORKING_HOURS.summary}
                    </p>
                    <p className="text-[var(--text-secondary)] text-sm">
                      {WORKING_HOURS.sunday}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 mt-8 sm:mt-9">
              <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4">
                <a
                  href={PHONE_HREF}
                  className="flex-1 min-w-0 flex items-center justify-center gap-2 bg-[var(--text-primary)] hover:bg-[var(--accent)] text-white py-3.5 px-6 rounded-xl font-bold text-base transition-colors"
                >
                  <Phone size={18} className="shrink-0" />
                  <span>Call Now</span>
                </a>
                <a
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-0 flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white py-3.5 px-6 rounded-xl font-bold text-base transition-colors"
                >
                  <MessageSquare size={18} className="shrink-0" />
                  <span>WhatsApp Quote</span>
                  <ArrowUpRight size={16} className="shrink-0" />
                </a>
              </div>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] py-3 px-5 rounded-xl font-semibold text-sm transition-colors"
              >
                <span>Open Full Enquiry Form &amp; Directions</span>
                <ArrowRight size={16} className="shrink-0" />
              </Link>
            </div>
          </div>

          {/* Embedded Google Map Flex Panel */}
          <div
            data-reveal
            className="w-full lg:w-1/2 min-w-0 rounded-[var(--radius-card)] overflow-hidden shadow-[var(--shadow-card)] border border-[var(--border)] min-h-[340px] sm:min-h-[420px] bg-[var(--surface)] flex"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14251.64547285196!2d83.3768222!3d26.7578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399144365f12e8c5%3A0xe5a3634ed1a83db6!2sRajendra%20Nagar%2C%20Gorakhpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710787000000!5m2!1sen!2sin"
              className="w-full flex-1 min-h-[340px] sm:min-h-[420px] border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Laalji Associates Location - Rajendra Nagar, Gorakhpur"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
