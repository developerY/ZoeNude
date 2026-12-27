export const MAX_NEWSLETTER_EMAIL_LENGTH = 254;
export const MAX_NEWSLETTER_SOURCE_LENGTH = 64;

export interface NewsletterRequestPayload {
  email?: unknown;
  source?: unknown;
  website?: unknown;
}

export type NewsletterValidationResult =
  | {
      ok: true;
      honeypot: true;
    }
  | {
      ok: true;
      honeypot: false;
      email: string;
      source: string;
    }
  | {
      ok: false;
      error: string;
    };

export interface NewsletterApiResponse {
  ok: boolean;
  status?: 'subscribed' | 'already_subscribed' | 'accepted';
  alreadySubscribed?: boolean;
  storage?: 'd1' | 'email_fallback' | 'dev_memory';
  error?: string;
  code?: string;
}

/**
 * Strips CR/LF and ASCII control characters, trims whitespace, and lowercases
 * an email address so duplicate signups are deduplicated consistently.
 */
export function normalizeNewsletterEmail(raw: string): string {
  return raw
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, '')
    .trim()
    .toLowerCase();
}

/**
 * Validates an already-normalized email address against pragmatic RFC rules.
 */
export function isValidNewsletterEmail(email: string): boolean {
  if (!email || email.length > MAX_NEWSLETTER_EMAIL_LENGTH) {
    return false;
  }
  if (email.includes('..') || email.startsWith('.') || email.endsWith('.')) {
    return false;
  }
  const atIndex = email.indexOf('@');
  if (atIndex <= 0 || atIndex !== email.lastIndexOf('@')) {
    return false;
  }
  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  if (local.length > 64 || domain.length < 4 || domain.length > 253) {
    return false;
  }
  if (local.startsWith('.') || local.endsWith('.')) {
    return false;
  }
  return /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(
    email
  );
}

/**
 * Sanitizes an optional signup source tag (e.g. "footer:/studio") to safe
 * printable slug characters with bounded length.
 */
export function sanitizeNewsletterSource(raw: unknown): string {
  if (typeof raw !== 'string') {
    return 'footer';
  }
  const cleaned = raw
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ')
    .replace(/[^a-zA-Z0-9/_:-]/g, '')
    .trim()
    .slice(0, MAX_NEWSLETTER_SOURCE_LENGTH);

  return cleaned || 'footer';
}

/**
 * Validates a raw JSON payload submitted to POST /api/newsletter.
 */
export function validateNewsletterPayload(
  payload: unknown
): NewsletterValidationResult {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const body = payload as NewsletterRequestPayload;

  // Silent honeypot check for automated bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { ok: true, honeypot: true };
  }

  if (typeof body.email !== 'string') {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const normalizedEmail = normalizeNewsletterEmail(body.email);
  if (!isValidNewsletterEmail(normalizedEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const source = sanitizeNewsletterSource(body.source);

  return {
    ok: true,
    honeypot: false,
    email: normalizedEmail,
    source,
  };
}
