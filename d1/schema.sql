-- Cloudflare D1 schema for ZOE · Nude Cosmetics ("Join The Circle" newsletter)
-- Run once via Cloudflare Dashboard (D1 Console) or CLI:
--   npx wrangler d1 execute zoe-nude-newsletter --remote --file=./d1/schema.sql
--
-- Export subscribers anytime from Cloudflare D1 Console or CLI:
--   npx wrangler d1 execute zoe-nude-newsletter --remote --command="SELECT email, source, created_at FROM newsletter_subscribers ORDER BY created_at DESC;"

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  source TEXT NOT NULL DEFAULT 'footer',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_created_at
  ON newsletter_subscribers (created_at DESC);
