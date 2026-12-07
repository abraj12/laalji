import { NextResponse } from 'next/server';

const ALLOWED_SIZES = new Set([
  '50 ml',
  '80 ml',
  '100 ml',
  '150 ml',
  '210 ml',
  '250 ml',
  'Not sure',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateStore = new Map();

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          code: 'RATE_LIMITED',
          message:
            'Too many enquiry attempts from this connection. Please wait a few minutes or call +91 9120222909 directly.',
        },
        { status: 429 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, code: 'INVALID_JSON', message: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    // Honeypot check
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json(
        { ok: false, code: 'SPAM_DETECTED', message: 'Invalid submission.' },
        { status: 400 }
      );
    }

    const fullName = String(body.fullName ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const email = String(body.email ?? '').trim();
    const productSize = String(body.productSize ?? 'Not sure').trim();
    const quantity = String(body.quantity ?? '').trim();
    const message = String(body.message ?? '').trim();

    const errors = {};

    if (fullName.length < 2 || fullName.length > 120) {
      errors.fullName = 'Please enter your full name (2–120 characters).';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
    }

    if (email && !EMAIL_RE.test(email)) {
      errors.email = 'Please enter a valid email address or leave this field blank.';
    }

    if (!ALLOWED_SIZES.has(productSize)) {
      errors.productSize = 'Please choose a valid product capacity option.';
    }

    if (quantity.length > 80) {
      errors.quantity = 'Approximate quantity must be 80 characters or fewer.';
    }

    if (message.length < 10 || message.length > 2000) {
      errors.message =
        'Please describe your requirement in at least 10 characters.';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          code: 'VALIDATION_ERROR',
          message: 'Please correct the highlighted fields and try again.',
          errors,
        },
        { status: 400 }
      );
    }

    const payload = {
      fullName,
      phone,
      email: email || undefined,
      productSize,
      quantity: quantity || undefined,
      message,
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: 'UPSTREAM_ERROR',
            message:
              'The enquiry service could not deliver your request right now. Please contact us via phone (+91 9120222909), email (laaljigkp@gmail.com), or WhatsApp.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message:
            'Thank you. Your wholesale enquiry has been submitted to Laalji Associates.',
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        code: 'ENDPOINT_NOT_CONFIGURED',
        message:
          'Direct online form delivery requires server mail/webhook configuration (ENQUIRY_WEBHOOK_URL). Please send your enquiry via WhatsApp, phone (+91 9120222909), or email (laaljigkp@gmail.com) using the quick options below.',
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: 'SERVER_ERROR',
        message:
          'Unable to process your enquiry right now. Please reach us directly by phone or email.',
      },
      { status: 500 }
    );
  }
}
