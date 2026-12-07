import { Suspense } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
} from 'lucide-react';
import InnerPageLayout from '@/components/InnerPageLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import StructuredData from '@/components/StructuredData';
import EnquiryForm from '@/components/EnquiryForm';
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  CANONICAL_HOME_URL,
  DIRECTIONS_URL,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  GENERAL_WHATSAPP_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_URL,
  WORKING_HOURS,
} from '@/data/catalog';

export const metadata = {
  title: {
    absolute: 'Contact Laalji Associates | Paper Cup Manufacturer Gorakhpur',
  },
  description:
    'Contact Laalji Associates in Gorakhpur, Uttar Pradesh for paper cup product information, wholesale enquiries, and current quotations.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}/contact`,
    siteName: BUSINESS_NAME,
    title: 'Contact Laalji Associates | Paper Cup Manufacturer Gorakhpur',
    description:
      'Get in touch with Laalji Associates in Rajendra Nagar, Gorakhpur for 50 ml to 250 ml paper cup wholesale enquiries and bulk quotes.',
    images: [
      {
        url: '/hero-bg-poster.jpg',
        width: 1280,
        height: 720,
        alt: 'Laalji Associates paper cup manufacturing facility in Gorakhpur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Laalji Associates | Paper Cup Manufacturer Gorakhpur',
    description:
      'Phone, email, WhatsApp, factory address, and wholesale enquiry form for Laalji Associates, Gorakhpur.',
    images: ['/hero-bg-poster.jpg'],
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', url: CANONICAL_HOME_URL },
    { name: 'Contact', url: `${SITE_URL}/contact` },
  ];

  return (
    <>
      <StructuredData
        pageType="ContactPage"
        pageUrl={`${SITE_URL}/contact`}
        pageId={`${SITE_URL}/contact#webpage`}
        pageName="Contact Laalji Associates | Paper Cup Manufacturer Gorakhpur"
        pageDescription="Contact Laalji Associates in Gorakhpur, Uttar Pradesh for paper cup product information, wholesale enquiries, and current quotations."
        breadcrumbs={breadcrumbs}
      />
      <InnerPageLayout>
        <section className="py-12 sm:py-16 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
            />

            <div className="max-w-3xl">
              <p className="font-mono text-[var(--accent)] font-semibold text-xs tracking-[0.2em] uppercase mb-3">
                Wholesale &amp; Factory Desk
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[var(--text-primary)] leading-[1.12] mb-4">
                Contact Laalji Associates for Paper Cup Enquiries
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                Reach out to our Rajendra Nagar, Gorakhpur office regarding any
                of our six paper cup capacities (50 ml to 250 ml), current
                pricing, or bulk wholesale requirements.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-[var(--catalogue-bg)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start mb-12">
              {/* Contact Information & Direct Actions */}
              <div className="w-full lg:w-5/12 min-w-0 flex flex-col gap-6">
                <div className="bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-8 border border-[var(--border)] shadow-[var(--shadow-card)] flex flex-col gap-6">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="bg-[var(--accent-soft)] p-3 rounded-xl text-[var(--accent)] shrink-0 border border-[var(--border)]">
                      <Phone size={20} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-bold text-[var(--text-primary)] text-xs uppercase tracking-wider mb-1">
                        Phone &amp; WhatsApp
                      </h2>
                      <a
                        href={PHONE_HREF}
                        className="font-mono text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors text-lg font-semibold"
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
                      <h2 className="font-bold text-[var(--text-primary)] text-xs uppercase tracking-wider mb-1">
                        Email
                      </h2>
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
                      <h2 className="font-bold text-[var(--text-primary)] text-xs uppercase tracking-wider mb-1">
                        Address
                      </h2>
                      <address className="not-italic text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        <strong className="text-[var(--text-primary)] font-bold">
                          {BUSINESS_NAME}
                        </strong>
                        <br />
                        {BUSINESS_ADDRESS.streetAddress}
                        <br />
                        {BUSINESS_ADDRESS.addressLocality},{' '}
                        {BUSINESS_ADDRESS.addressRegion}{' '}
                        <span className="font-mono">
                          {BUSINESS_ADDRESS.postalCode}
                        </span>
                        <br />
                        {BUSINESS_ADDRESS.countryName}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 min-w-0">
                    <div className="bg-[var(--accent-soft)] p-3 rounded-xl text-[var(--accent)] shrink-0 border border-[var(--border)]">
                      <Clock size={20} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-bold text-[var(--text-primary)] text-xs uppercase tracking-wider mb-1">
                        Reported Working Hours
                      </h2>
                      <p className="text-sm sm:text-base text-[var(--text-primary)]">
                        {WORKING_HOURS.summary}
                      </p>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {WORKING_HOURS.sunday}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={PHONE_HREF}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[var(--text-primary)] hover:bg-[var(--accent)] text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors"
                    >
                      <Phone size={16} />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={GENERAL_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors"
                    >
                      <MessageSquare size={16} />
                      <span>WhatsApp</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>

                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold py-3 px-4 rounded-xl text-sm transition-colors"
                  >
                    <Navigation size={15} className="text-[var(--accent)]" />
                    <span>Get Directions on Google Maps</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              {/* Enquiry Form */}
              <div className="w-full lg:w-7/12 min-w-0">
                <Suspense
                  fallback={
                    <div className="bg-[var(--surface)] rounded-[var(--radius-card)] p-8 border border-[var(--border)] text-sm text-[var(--text-secondary)]">
                      Loading enquiry form...
                    </div>
                  }
                >
                  <EnquiryForm />
                </Suspense>
              </div>
            </div>

            {/* Map Embed */}
            <div className="rounded-[var(--radius-card)] overflow-hidden shadow-[var(--shadow-card)] border border-[var(--border)] bg-[var(--surface)] min-h-[340px] sm:min-h-[400px] flex mb-8">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14251.64547285196!2d83.3768222!3d26.7578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399144365f12e8c5%3A0xe5a3634ed1a83db6!2sRajendra%20Nagar%2C%20Gorakhpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710787000000!5m2!1sen!2sin"
                className="w-full flex-1 min-h-[340px] sm:min-h-[400px] border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Laalji Associates Location - Rajendra Nagar, Gorakhpur"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <span className="text-[var(--text-secondary)]">Explore further:</span>
              <Link
                href="/products"
                className="text-[var(--accent)] hover:underline"
              >
                Paper Cup Catalogue
              </Link>
              <Link
                href="/about"
                className="text-[var(--accent)] hover:underline"
              >
                About Laalji Associates
              </Link>
              <Link
                href="/facility"
                className="text-[var(--accent)] hover:underline"
              >
                Manufacturing Facility
              </Link>
            </div>
          </div>
        </section>
      </InnerPageLayout>
    </>
  );
}
