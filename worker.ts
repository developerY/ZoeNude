const FROM_EMAIL = 'contact@zoenude.com';
const TO_EMAIL = 'developer@ylabz.com';
const MAX_BODY_BYTES = 16 * 1024;

const ALLOWED_TOPICS = new Set([
  'Client Concierge',
  'Shade Consultation',
  'Press & Editorial',
  'Retail & Distribution',
  'Laboratory & Formulation',
  'General Inquiry',
]);

interface EmailSendMessage {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

interface EmailSendResult {
  messageId?: string;
  message_id?: string;
}

interface SendEmailBinding {
  send(message: EmailSendMessage): Promise<EmailSendResult | void>;
}

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface WorkerEnv {
  EMAIL?: SendEmailBinding;
  ASSETS?: AssetsBinding;
}

function jsonResponse(payload: Record<string, unknown>, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').trim();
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

async function handleContactPost(request: Request, env: WorkerEnv): Promise<Response> {
  try {
    const contentLengthHeader = request.headers.get('content-length');
    if (contentLengthHeader) {
      const declaredLength = Number(contentLengthHeader);
      if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
        return jsonResponse({ ok: false, error: 'Message payload is too large.' }, 413);
      }
    }

    const rawText = await request.text();
    if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Message payload is too large.' }, 413);
    }

    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return jsonResponse({ ok: false, error: 'Invalid request payload.' }, 400);
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON body.' }, 400);
    }

    // Silent honeypot check for automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return jsonResponse({ ok: true, status: 'accepted' }, 200);
    }

    const rawName = typeof body.name === 'string' ? sanitizeHeaderValue(body.name) : '';
    const rawEmail = typeof body.email === 'string' ? sanitizeHeaderValue(body.email) : '';
    const rawTopic = typeof body.topic === 'string' ? sanitizeHeaderValue(body.topic) : 'General Inquiry';
    const rawSubject = typeof body.subject === 'string' ? sanitizeHeaderValue(body.subject) : '';
    const rawCompany = typeof body.company === 'string' ? sanitizeHeaderValue(body.company) : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (rawName.length < 2 || rawName.length > 120) {
      return jsonResponse({ ok: false, error: 'Please provide your full name (2 to 120 characters).' }, 400);
    }

    if (!isValidEmail(rawEmail)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }

    const topic = ALLOWED_TOPICS.has(rawTopic) ? rawTopic : 'General Inquiry';

    if (rawSubject.length < 2 || rawSubject.length > 160) {
      return jsonResponse({ ok: false, error: 'Please enter a subject (2 to 160 characters).' }, 400);
    }

    if (rawCompany.length > 120) {
      return jsonResponse({ ok: false, error: 'Organization name must be 120 characters or fewer.' }, 400);
    }

    if (rawMessage.length < 10 || rawMessage.length > 5000) {
      return jsonResponse({ ok: false, error: 'Please enter a message between 10 and 5,000 characters.' }, 400);
    }

    if (!env.EMAIL || typeof env.EMAIL.send !== 'function') {
      return jsonResponse(
        {
          ok: false,
          code: 'EMAIL_BINDING_MISSING',
          error: 'Cloudflare Email Service binding (EMAIL) is not configured on this Worker.',
        },
        503
      );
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
          Sent via Cloudflare Email Service from ${escapeHtml(FROM_EMAIL)} · Reply directly to respond to ${escapeHtml(rawEmail)}.
        </td>
      </tr>
    </table>
  </body>
</html>`;

    const result = await env.EMAIL.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: rawEmail,
      subject: emailSubject,
      text: textLines.join('\n'),
      html: htmlBody,
    });

    const messageId =
      result && typeof result === 'object'
        ? result.messageId ?? result.message_id ?? null
        : null;

    return jsonResponse({
      ok: true,
      messageId,
      status: 'sent',
    });
  } catch (error) {
    const errObj = error && typeof error === 'object' ? (error as { code?: string; message?: string }) : null;
    const errCode = typeof errObj?.code === 'string' ? errObj.code : '';
    const errMessage = typeof errObj?.message === 'string' ? errObj.message : '';

    if (
      errCode === 'E_RECIPIENT_PLAN_RESTRICTED' ||
      errMessage.includes('E_RECIPIENT_PLAN_RESTRICTED')
    ) {
      return jsonResponse(
        {
          ok: false,
          code: 'E_RECIPIENT_PLAN_RESTRICTED',
          error: `Cloudflare Free plan requires ${TO_EMAIL} to be added and verified as a destination address under Email Service in your Cloudflare dashboard.`,
        },
        403
      );
    }

    if (
      errCode === 'E_SENDER_NOT_VERIFIED' ||
      errMessage.includes('E_SENDER_NOT_VERIFIED')
    ) {
      return jsonResponse(
        {
          ok: false,
          code: 'E_SENDER_NOT_VERIFIED',
          error: `Ensure zoenude.com is onboarded under Cloudflare Email Service → Email Sending to send from ${FROM_EMAIL}.`,
        },
        403
      );
    }

    console.error('[worker/contact] Cloudflare Email Service error:', errCode, errMessage);
    return jsonResponse(
      {
        ok: false,
        error: 'Unable to send your message right now. Please try again shortly.',
      },
      502
    );
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method === 'POST') {
        return handleContactPost(request, env);
      }
      return jsonResponse(
        { ok: false, error: 'Method not allowed.' },
        405,
        { Allow: 'POST' }
      );
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ ok: false, error: 'Not found.' }, 404);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found', { status: 404 });
  },
};
