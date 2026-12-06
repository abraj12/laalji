'use client';

import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {
  EMAIL_ADDRESS,
  GENERAL_WHATSAPP_URL,
  PHONE_DISPLAY,
  PHONE_RAW,
} from '@/data/catalog';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#f8faf5] border-t border-stone-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block font-mono text-brand-red font-semibold text-xs tracking-[0.2em] uppercase mb-3">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 mb-4">
            Direct Factory Enquiries
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Ready to place a wholesale order or discuss custom cup printing?
            Connect directly via phone or WhatsApp for quick quotations.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-10">
          {/* Contact Details Flex Card */}
          <div
            data-reveal
            className="w-full lg:w-1/2 min-w-0 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-200 flex flex-col justify-between"
          >
            <div className="min-w-0">
              <h3 className="text-2xl font-bold text-stone-900 mb-7 sm:mb-8">
                Factory Contact Details
              </h3>

              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="bg-red-50 p-3 rounded-xl text-brand-red shrink-0 border border-red-100">
                    <Phone size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider mb-1">
                      Phone &amp; WhatsApp
                    </h4>
                    <a
                      href={`tel:${PHONE_RAW}`}
                      className="font-mono text-stone-800 hover:text-brand-red transition-colors text-base sm:text-lg font-semibold"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 min-w-0">
                  <div className="bg-red-50 p-3 rounded-xl text-brand-red shrink-0 border border-red-100">
                    <Mail size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider mb-1">
                      Email
                    </h4>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="text-stone-800 hover:text-brand-red transition-colors text-base sm:text-lg font-semibold break-all"
                    >
                      {EMAIL_ADDRESS}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 min-w-0">
                  <div className="bg-red-50 p-3 rounded-xl text-brand-red shrink-0 border border-red-100">
                    <MapPin size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider mb-1">
                      Factory Address
                    </h4>
                    <address className="not-italic text-stone-700 text-sm sm:text-base leading-relaxed font-medium">
                      <strong className="text-stone-900 font-bold">
                        LAA LJI ASSOCIATES
                      </strong>
                      <br />
                      Paper Cup Manufacturing
                      <br />
                      Dwarikapuri Colony, Rajendra Nagar
                      <br />
                      Gorakhnath Road, Gorakhpur —{' '}
                      <span className="font-mono">273015</span>
                      <br />
                      <span className="text-sm text-stone-500">
                        Uttar Pradesh, India
                      </span>
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4 min-w-0">
                  <div className="bg-red-50 p-3 rounded-xl text-brand-red shrink-0 border border-red-100">
                    <Clock size={20} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider mb-1">
                      Working Hours
                    </h4>
                    <p className="text-stone-700 text-sm sm:text-base">
                      Monday – Saturday: 8:00 AM – 7:00 PM
                    </p>
                    <p className="text-stone-500 text-sm">
                      Sunday: By Appointment
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 mt-8 sm:mt-9">
              <a
                href={`tel:${PHONE_RAW}`}
                className="flex-1 min-w-0 flex items-center justify-center gap-2 bg-stone-900 hover:bg-brand-red text-white py-3.5 px-6 rounded-xl font-bold text-base transition-colors"
              >
                <Phone size={18} className="shrink-0" />
                <span>Call Now</span>
              </a>
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-0 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white py-3.5 px-6 rounded-xl font-bold text-base transition-colors"
              >
                <MessageSquare size={18} className="shrink-0" />
                <span>WhatsApp Order</span>
                <ArrowUpRight size={16} className="shrink-0" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map Flex Panel */}
          <div
            data-reveal
            className="w-full lg:w-1/2 min-w-0 rounded-3xl overflow-hidden shadow-sm border border-stone-200 min-h-[340px] sm:min-h-[420px] bg-white flex"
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
