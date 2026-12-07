'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  buildWhatsAppUrl,
} from '@/data/catalog';

const SIZE_OPTIONS = [
  '50 ml',
  '80 ml',
  '100 ml',
  '150 ml',
  '210 ml',
  '250 ml',
  'Not sure',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialSizeParam = searchParams.get('size');
  const initialSize = SIZE_OPTIONS.includes(initialSizeParam)
    ? initialSizeParam
    : 'Not sure';

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    productSize: initialSize,
    quantity: '',
    message: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateClient = () => {
    const errors = {};
    const name = form.fullName.trim();
    const digits = form.phone.replace(/\D/g, '');
    const email = form.email.trim();
    const msg = form.message.trim();

    if (name.length < 2 || name.length > 120) {
      errors.fullName = 'Please enter your full name (2–120 characters).';
    }
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
    }
    if (email && !EMAIL_RE.test(email)) {
      errors.email =
        'Please enter a valid email address or leave this field blank.';
    }
    if (msg.length < 10 || msg.length > 2000) {
      errors.message =
        'Please share your requirement in at least 10 characters.';
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields below.',
      });
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        setStatus({
          type: 'success',
          message:
            data.message ||
            'Thank you. Your wholesale enquiry has been submitted.',
        });
        setForm({
          fullName: '',
          phone: '',
          email: '',
          productSize: initialSize,
          quantity: '',
          message: '',
          website: '',
        });
      } else {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setStatus({
          type: 'error',
          message:
            data.message ||
            'Unable to send the enquiry online right now. Please use WhatsApp, phone, or email below.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error while submitting the form. Please reach us directly via WhatsApp, phone, or email below.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const prefilledSummary = [
    'Hello Laalji Associates,',
    form.fullName ? `Name: ${form.fullName.trim()}` : null,
    form.phone ? `Phone: ${form.phone.trim()}` : null,
    form.email ? `Email: ${form.email.trim()}` : null,
    `Cup Size: ${form.productSize}`,
    form.quantity ? `Approximate Quantity: ${form.quantity.trim()}` : null,
    form.message ? `Requirement: ${form.message.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const fallbackWhatsappUrl = buildWhatsAppUrl(prefilledSummary);
  const fallbackMailtoUrl = `${EMAIL_HREF}?subject=${encodeURIComponent(
    `Paper Cup Wholesale Enquiry (${form.productSize})`
  )}&body=${encodeURIComponent(prefilledSummary)}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[var(--surface)] rounded-[var(--radius-card)] p-6 sm:p-8 border border-[var(--border)] shadow-[var(--shadow-card)] flex flex-col gap-5"
    >
      <div>
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1.5">
          Send a Wholesale Enquiry
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Share your required cup size and order details to request a quotation
          from our Gorakhpur sales desk.
        </p>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <label
            htmlFor="fullName"
            className="text-sm font-semibold text-[var(--text-primary)]"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? 'err-fullName' : undefined}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--catalogue-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-stone-400 focus:border-[var(--accent)] focus:bg-white focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p id="err-fullName" className="text-xs text-red-700 font-medium">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <label
            htmlFor="phone"
            className="text-sm font-semibold text-[var(--text-primary)]"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? 'err-phone' : undefined}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--catalogue-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-stone-400 focus:border-[var(--accent)] focus:bg-white focus:outline-none"
          />
          {fieldErrors.phone && (
            <p id="err-phone" className="text-xs text-red-700 font-medium">
              {fieldErrors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-[var(--text-primary)]"
          >
            Email <span className="text-xs font-normal text-[var(--text-secondary)]">(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'err-email' : undefined}
            placeholder="name@company.com"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--catalogue-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-stone-400 focus:border-[var(--accent)] focus:bg-white focus:outline-none"
          />
          {fieldErrors.email && (
            <p id="err-email" className="text-xs text-red-700 font-medium">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <label
            htmlFor="productSize"
            className="text-sm font-semibold text-[var(--text-primary)]"
          >
            Product Size
          </label>
          <select
            id="productSize"
            name="productSize"
            value={form.productSize}
            onChange={handleChange}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--catalogue-bg)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:bg-white focus:outline-none"
          >
            {SIZE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="quantity"
          className="text-sm font-semibold text-[var(--text-primary)]"
        >
          Approximate Quantity{' '}
          <span className="text-xs font-normal text-[var(--text-secondary)]">
            (optional)
          </span>
        </label>
        <input
          id="quantity"
          name="quantity"
          type="text"
          value={form.quantity}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.quantity)}
          aria-describedby={fieldErrors.quantity ? 'err-quantity' : undefined}
          placeholder="e.g. Bulk carton enquiry or monthly requirement"
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--catalogue-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-stone-400 focus:border-[var(--accent)] focus:bg-white focus:outline-none"
        />
        {fieldErrors.quantity && (
          <p id="err-quantity" className="text-xs text-red-700 font-medium">
            {fieldErrors.quantity}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="message"
          className="text-sm font-semibold text-[var(--text-primary)]"
        >
          Message / Requirement <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'err-message' : undefined}
          placeholder="Tell us the cup sizes, intended beverage/catering use, and city/location for your quotation."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--catalogue-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-stone-400 focus:border-[var(--accent)] focus:bg-white focus:outline-none resize-y"
        />
        {fieldErrors.message && (
          <p id="err-message" className="text-xs text-red-700 font-medium">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {status.type === 'success' && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3 text-sm text-emerald-900"
        >
          <CheckCircle2 size={18} className="text-emerald-700 shrink-0 mt-0.5" />
          <p>{status.message}</p>
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex flex-col gap-3 text-sm text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
            <p>{status.message}</p>
          </div>
          <div className="flex flex-wrap gap-2.5 pl-6">
            <a
              href={fallbackWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-xs px-3.5 py-2 rounded-lg transition-colors"
            >
              <MessageSquare size={14} />
              <span>Send via WhatsApp</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href={fallbackMailtoUrl}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-stone-100 text-[var(--text-primary)] border border-stone-300 font-semibold text-xs px-3.5 py-2 rounded-lg transition-colors"
            >
              <Mail size={14} />
              <span>Send via Email ({EMAIL_ADDRESS})</span>
            </a>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-stone-100 text-[var(--text-primary)] border border-stone-300 font-mono font-semibold text-xs px-3.5 py-2 rounded-lg transition-colors"
            >
              <Phone size={14} />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-60 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
        >
          <Send size={16} />
          <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
        </button>
        <a
          href={fallbackWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[var(--catalogue-bg)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--border)] font-semibold px-5 py-3.5 rounded-xl text-sm transition-colors"
        >
          <MessageSquare size={16} className="text-[var(--accent)]" />
          <span>Send Directly on WhatsApp</span>
          <ArrowUpRight size={15} />
        </a>
      </div>
    </form>
  );
}
