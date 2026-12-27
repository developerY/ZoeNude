import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { validateNewsletterPayload } from './src/utils/newsletter.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DEFAULT_FROM_EMAIL = 'contact@zoenude.com';
const DEFAULT_TO_EMAIL = 'developer@ylabz.com';

const ALLOWED_TOPICS = new Set([
  'Client Concierge',
  'Shade Consultation',
  'Press & Editorial',
  'Retail & Distribution',
  'Laboratory & Formulation',
  'General Inquiry',
]);

// Simple in-memory sliding-window rate limiter per IP (5 requests / 15 min)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

// Local preview store mirroring Cloudflare D1 deduplication during development
const devNewsletterSubscribers = new Map<
  string,
  { email: string; source: string; createdAt: string }
>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimitStore.size > 1000) {
    for (const [key, entries] of rateLimitStore) {
      if (entries.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(key);
      }
    }
  }
  const timestamps = rateLimitStore.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  if (email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

interface CloudflareEmailError {
  code?: number | string;
  message?: string;
}

interface CloudflareEmailResponse {
  success?: boolean;
  errors?: CloudflareEmailError[];
  messages?: unknown[];
  result?: {
    message_id?: string;
    delivered?: string[];
    queued?: string[];
    permanent_bounces?: string[];
    suppressed_recipients?: string[];
  } | null;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(clientIp)) {
        res.status(429).json({
          ok: false,
          error: 'Too many messages sent recently. Please wait a few minutes before trying again.',
        });
        return;
      }

      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ ok: false, error: 'Invalid request payload.' });
        return;
      }

      // Silent honeypot check for automated bots
      if (typeof body.website === 'string' && body.website.trim().length > 0) {
        res.status(200).json({ ok: true, status: 'accepted' });
        return;
      }

      const rawName = typeof body.name === 'string' ? sanitizeHeaderValue(body.name) : '';
      const rawEmail = typeof body.email === 'string' ? sanitizeHeaderValue(body.email) : '';
      const rawTopic = typeof body.topic === 'string' ? sanitizeHeaderValue(body.topic) : 'General Inquiry';
      const rawSubject = typeof body.subject === 'string' ? sanitizeHeaderValue(body.subject) : '';
      const rawCompany = typeof body.company === 'string' ? sanitizeHeaderValue(body.company) : '';
      const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

      if (rawName.length < 2 || rawName.length > 120) {
        res.status(400).json({ ok: false, error: 'Please provide your full name (2 to 120 characters).' });
        return;
      }

      if (!isValidEmail(rawEmail)) {
        res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
        return;
      }

      const topic = ALLOWED_TOPICS.has(rawTopic) ? rawTopic : 'General Inquiry';

      if (rawSubject.length < 2 || rawSubject.length > 160) {
        res.status(400).json({ ok: false, error: 'Please enter a subject (2 to 160 characters).' });
        return;
      }

      if (rawCompany.length > 120) {
        res.status(400).json({ ok: false, error: 'Organization name must be 120 characters or fewer.' });
        return;
      }

      if (rawMessage.length < 10 || rawMessage.length > 5000) {
        res.status(400).json({ ok: false, error: 'Please enter a message between 10 and 5,000 characters.' });
        return;
      }

      const accountId = (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim();
      const apiToken = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
      const fromEmail = sanitizeHeaderValue(process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL);
      const toEmail = sanitizeHeaderValue(process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL);

      if (!accountId || !apiToken) {
        res.status(503).json({
          ok: false,
          code: 'EMAIL_SERVICE_UNCONFIGURED',
          error:
            'Email sending is not configured yet on the server. Add CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (with Email Sending Write permission) in Secrets to enable delivery.',
        });
        return;
      }

      if (!/^[a-zA-Z0-9_-]{16,64}$/.test(accountId)) {
        res.status(500).json({
          ok: false,
          error: 'Invalid CLOUDFLARE_ACCOUNT_ID format in server configuration.',
        });
        return;
      }

      const emailSubject = `[ZOE Contact · ${topic}] ${rawSubject}`;
      const submittedAt = new Date().toISOString();

      const textLines = [
        'New Contact Inquiry — ZOE · Nude Cosmetics',
        '==========================================',
        `Topic: ${topic}`,
        `Name: ${rawName}`,
        `Email: ${rawEmail}`,
        ...(rawCompany ? [`Organization: ${rawCompany}`] : []),
        `Subject: ${rawSubject}`,
        `Submitted: ${submittedAt}`,
        '',
        'Message:',
        rawMessage,
      ];

      const htmlBody = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#FCF9F3;color:#2B211E;font-family:Georgia,serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #EADED5;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;background:#FAF6F0;border-bottom:1px solid #EADED5;">
          <div style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#85513f;font-weight:600;">ZOE · NUDE COSMETICS</div>
          <h1 style="margin:8px 0 0;font-size:22px;font-weight:normal;color:#2B211E;">New Atelier Inquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#4E4542;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="6" style="border-collapse:collapse;margin-bottom:18px;">
            <tr><td style="width:120px;color:#85513f;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Topic</td><td style="color:#2B211E;font-weight:600;">${escapeHtml(topic)}</td></tr>
            <tr><td style="color:#85513f;font-size:12px;text-transform:uppercase;letter-spacing:1px;">From</td><td style="color:#2B211E;">${escapeHtml(rawName)} &lt;${escapeHtml(rawEmail)}&gt;</td></tr>
            ${rawCompany ? `<tr><td style="color:#85513f;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Organization</td><td style="color:#2B211E;">${escapeHtml(rawCompany)}</td></tr>` : ''}
            <tr><td style="color:#85513f;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Subject</td><td style="color:#2B211E;">${escapeHtml(rawSubject)}</td></tr>
          </table>
          <div style="padding-top:16px;border-top:1px solid #EADED5;white-space:pre-wrap;color:#2B211E;">${escapeHtml(rawMessage)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background:#FAF6F0;border-top:1px solid #EADED5;font-family:Arial,sans-serif;font-size:11px;color:#6E625D;">
          Sent via Cloudflare Email Service from ${escapeHtml(fromEmail)} · Reply directly to respond to ${escapeHtml(rawEmail)}.
        </td>
      </tr>
    </table>
  </body>
</html>`;

      const cloudflareUrl = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/email/sending/send`;

      const cfResponse = await fetch(cloudflareUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiToken}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: toEmail,
          reply_to: rawEmail,
          subject: emailSubject,
          text: textLines.join('\n'),
          html: htmlBody,
        }),
      });

      const cfData = (await cfResponse.json().catch(() => null)) as CloudflareEmailResponse | null;

      if (!cfResponse.ok || !cfData?.success) {
        const primaryError = cfData?.errors?.[0];
        const rawErrMsg = primaryError?.message || '';
        const errCode = String(primaryError?.code || '');

        if (
          rawErrMsg.includes('E_RECIPIENT_PLAN_RESTRICTED') ||
          errCode.includes('E_RECIPIENT_PLAN_RESTRICTED')
        ) {
          res.status(403).json({
            ok: false,
            code: 'RECIPIENT_NOT_VERIFIED',
            error: `Cloudflare Free plan requires ${toEmail} to be added as a verified destination address under Email Service in your Cloudflare dashboard.`,
          });
          return;
        }

        console.error('[contact] Cloudflare Email Service error:', cfResponse.status, errCode, rawErrMsg);
        res.status(502).json({
          ok: false,
          error:
            rawErrMsg
              ? `Unable to send message via Cloudflare Email Service (${rawErrMsg}).`
              : 'Unable to deliver your message right now. Please try again shortly.',
        });
        return;
      }

      const delivered = cfData.result?.delivered ?? [];
      const queued = cfData.result?.queued ?? [];
      const bounced = cfData.result?.permanent_bounces ?? [];
      const suppressed = cfData.result?.suppressed_recipients ?? [];

      if (bounced.length > 0 || suppressed.length > 0) {
        res.status(502).json({
          ok: false,
          error: 'The destination address could not accept the message at this time.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        messageId: cfData.result?.message_id ?? null,
        status: delivered.length > 0 ? 'delivered' : queued.length > 0 ? 'queued' : 'sent',
      });
    } catch (error) {
      console.error('[contact] Unexpected error sending email:', error instanceof Error ? error.message : 'Unknown error');
      res.status(500).json({
        ok: false,
        error: 'An unexpected error occurred while sending your message. Please try again.',
      });
    }
  });

  app.post('/api/newsletter', async (req: Request, res: Response) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(`newsletter:${clientIp}`)) {
        res.status(429).json({
          ok: false,
          error: 'Too many signup attempts recently. Please wait a few minutes and try again.',
        });
        return;
      }

      const validation = validateNewsletterPayload(req.body);
      if (!validation.ok) {
        res.status(400).json({ ok: false, error: validation.error });
        return;
      }

      if (validation.honeypot) {
        res.status(200).json({ ok: true, status: 'accepted' });
        return;
      }

      const { email, source } = validation;
      const submittedAt = new Date().toISOString();

      if (devNewsletterSubscribers.has(email)) {
        res.status(200).json({
          ok: true,
          status: 'already_subscribed',
          alreadySubscribed: true,
          storage: 'dev_memory',
        });
        return;
      }

      devNewsletterSubscribers.set(email, { email, source, createdAt: submittedAt });

      // Optional non-fatal notification via Cloudflare Email Service when configured
      const accountId = (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim();
      const apiToken = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
      if (accountId && apiToken && /^[a-zA-Z0-9_-]{16,64}$/.test(accountId)) {
        const fromEmail = sanitizeHeaderValue(process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL);
        const toEmail = sanitizeHeaderValue(process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL);
        try {
          await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/email/sending/send`,
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${apiToken}`,
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              body: JSON.stringify({
                from: fromEmail,
                to: toEmail,
                reply_to: email,
                subject: `[ZOE Circle] New subscriber: ${sanitizeHeaderValue(email)}`,
                text: `New Circle Newsletter Subscriber\nEmail: ${email}\nSource: ${source}\nSubscribed At: ${submittedAt}`,
                html: `<p><strong>New Join The Circle Subscriber</strong></p><p>Email: ${escapeHtml(email)}<br/>Source: ${escapeHtml(source)}<br/>Timestamp: ${escapeHtml(submittedAt)}</p>`,
              }),
            }
          );
        } catch (emailErr) {
          console.error(
            '[newsletter] Non-fatal notification error:',
            emailErr instanceof Error ? emailErr.message : 'Unknown error'
          );
        }
      }

      res.status(200).json({
        ok: true,
        status: 'subscribed',
        alreadySubscribed: false,
        storage: 'dev_memory',
      });
    } catch (error) {
      console.error(
        '[newsletter] Unexpected error:',
        error instanceof Error ? error.message : 'Unknown error'
      );
      res.status(500).json({
        ok: false,
        error: 'Unable to save your subscription right now. Please try again shortly.',
      });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Not found' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
