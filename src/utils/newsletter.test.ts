import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../../worker';
import {
  isValidNewsletterEmail,
  normalizeNewsletterEmail,
  sanitizeNewsletterSource,
  validateNewsletterPayload,
} from './newsletter';

test('normalizeNewsletterEmail trims, lowercases, and strips control characters', () => {
  assert.equal(
    normalizeNewsletterEmail('  Elena.Test@Example.COM \r\n'),
    'elena.test@example.com'
  );
  assert.equal(
    normalizeNewsletterEmail('user\x00@zoenude.com'),
    'user@zoenude.com'
  );
});

test('isValidNewsletterEmail accepts valid addresses and rejects malformed inputs', () => {
  assert.equal(isValidNewsletterEmail('member@zoenude.com'), true);
  assert.equal(isValidNewsletterEmail('first.last+circle@sub.domain.co'), true);

  assert.equal(isValidNewsletterEmail(''), false);
  assert.equal(isValidNewsletterEmail('not-an-email'), false);
  assert.equal(isValidNewsletterEmail('missing@tld'), false);
  assert.equal(isValidNewsletterEmail('double..dot@example.com'), false);
  assert.equal(isValidNewsletterEmail('.leading@example.com'), false);
  assert.equal(isValidNewsletterEmail('trailing.@example.com'), false);
  assert.equal(isValidNewsletterEmail('two@@example.com'), false);
  assert.equal(
    isValidNewsletterEmail(`${'a'.repeat(250)}@example.com`),
    false
  );
});

test('sanitizeNewsletterSource restricts source tags to safe bounded slugs', () => {
  assert.equal(sanitizeNewsletterSource('footer:/studio'), 'footer:/studio');
  assert.equal(
    sanitizeNewsletterSource('footer:<script>alert(1)</script>'),
    'footer:scriptalert1/script'
  );
  assert.equal(sanitizeNewsletterSource('   '), 'footer');
  assert.equal(sanitizeNewsletterSource(null), 'footer');
  assert.equal(
    sanitizeNewsletterSource('a'.repeat(120)).length,
    64
  );
});

test('validateNewsletterPayload handles valid signups, invalid emails, and honeypot bots', () => {
  const valid = validateNewsletterPayload({
    email: '  Circle.Member@ZoeNude.com ',
    source: 'footer:/shop',
    website: '',
  });
  assert.deepEqual(valid, {
    ok: true,
    honeypot: false,
    email: 'circle.member@zoenude.com',
    source: 'footer:/shop',
  });

  const bot = validateNewsletterPayload({
    email: 'bot@example.com',
    website: 'https://spam.example',
  });
  assert.deepEqual(bot, { ok: true, honeypot: true });

  const invalid = validateNewsletterPayload({ email: 'bad-email' });
  assert.equal(invalid.ok, false);

  const nonObject = validateNewsletterPayload(['email@example.com']);
  assert.equal(nonObject.ok, false);
});

test('Cloudflare Worker POST /api/newsletter stores in D1 with parameterized SQL, deduplicates, and notifies once', async () => {
  const rows = new Map<string, { email: string; source: string; createdAt: string }>();
  const sentEmails: Array<{ to: string; subject: string }> = [];
  const preparedQueries: string[] = [];

  const mockDb = {
    prepare(query: string) {
      preparedQueries.push(query);
      let boundValues: unknown[] = [];
      return {
        bind(...values: unknown[]) {
          boundValues = values;
          return this;
        },
        async run() {
          if (query.trim().startsWith('CREATE TABLE')) {
            return { success: true, meta: { changes: 0 } };
          }
          if (query.includes('INSERT OR IGNORE INTO newsletter_subscribers')) {
            const [email, source, createdAt] = boundValues as [string, string, string];
            if (rows.has(email)) {
              return { success: true, meta: { changes: 0 } };
            }
            rows.set(email, { email, source, createdAt });
            return { success: true, meta: { changes: 1 } };
          }
          throw new Error(`Unexpected SQL: ${query}`);
        },
      };
    },
  };

  const mockEmail = {
    async send(msg: { to: string; subject: string }) {
      sentEmails.push({ to: msg.to, subject: msg.subject });
      return { messageId: 'msg-1' };
    },
  };

  // First signup
  const res1 = await worker.fetch(
    new Request('https://zoenude.com/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'Member@Example.com', source: 'footer:/studio' }),
    }),
    { DB: mockDb, EMAIL: mockEmail }
  );
  assert.equal(res1.status, 200);
  const json1 = await res1.json();
  assert.equal(json1.ok, true);
  assert.equal(json1.status, 'subscribed');
  assert.equal(json1.alreadySubscribed, false);
  assert.equal(json1.storage, 'd1');
  assert.equal(rows.size, 1);
  assert.equal(rows.get('member@example.com')?.source, 'footer:/studio');
  assert.equal(sentEmails.length, 1);

  // Verify SQL uses parameter placeholders, never interpolated email
  assert.ok(
    preparedQueries.every((q) => !q.includes('member@example.com')),
    'SQL statements must be strictly parameterized'
  );

  // Duplicate signup (different casing) should deduplicate cleanly and skip duplicate notification email
  const res2 = await worker.fetch(
    new Request('https://zoenude.com/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: '  member@example.com  ', source: 'footer:/' }),
    }),
    { DB: mockDb, EMAIL: mockEmail }
  );
  assert.equal(res2.status, 200);
  const json2 = await res2.json();
  assert.equal(json2.ok, true);
  assert.equal(json2.status, 'already_subscribed');
  assert.equal(json2.alreadySubscribed, true);
  assert.equal(sentEmails.length, 1);

  // GET /api/newsletter must be rejected (no public subscriber export)
  const getRes = await worker.fetch(
    new Request('https://zoenude.com/api/newsletter', { method: 'GET' }),
    { DB: mockDb, EMAIL: mockEmail }
  );
  assert.equal(getRes.status, 405);
});

test('Cloudflare Worker POST /api/newsletter falls back to EMAIL when DB binding is not yet attached', async () => {
  const sentEmails: string[] = [];
  const res = await worker.fetch(
    new Request('https://zoenude.com/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'early@example.com', source: 'footer:/' }),
    }),
    {
      EMAIL: {
        async send(msg: { subject: string }) {
          sentEmails.push(msg.subject);
        },
      },
    }
  );
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.ok, true);
  assert.equal(json.storage, 'email_fallback');
  assert.equal(sentEmails.length, 1);
});
