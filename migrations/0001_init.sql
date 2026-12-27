-- Cloudflare D1 Schema for Quantiqora
-- Run via Cloudflare Dashboard (D1 -> Console) or:
-- npx wrangler d1 execute quantiqora-db --remote --file=migrations/0001_init.sql

CREATE TABLE IF NOT EXISTS prepwave_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  board_or_course TEXT NOT NULL,
  category TEXT NOT NULL,
  youtube_url TEXT NOT NULL DEFAULT '',
  related_content TEXT NOT NULL,
  pdf_url TEXT NOT NULL DEFAULT '',
  price_inr INTEGER NOT NULL DEFAULT 0,
  date_added TEXT NOT NULL,
  published INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS upi_orders (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL,
  item_title TEXT NOT NULL,
  amount_inr INTEGER NOT NULL,
  buyer_name TEXT NOT NULL,
  buyer_contact TEXT NOT NULL,
  utr_number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION',
  access_code TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  reviewed_at TEXT,
  review_note TEXT
);

CREATE INDEX IF NOT EXISTS idx_upi_orders_utr ON upi_orders(utr_number);

CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  type TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  copyright_declared INTEGER DEFAULT 0,
  drive_url TEXT,
  moderation_status TEXT DEFAULT 'PENDING_REVIEW',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS takedown_requests (
  id TEXT PRIMARY KEY,
  claimant_name TEXT NOT NULL,
  claimant_email TEXT NOT NULL,
  organization TEXT,
  resource_id_or_title TEXT NOT NULL,
  resource_url TEXT,
  reason TEXT NOT NULL,
  evidence_url TEXT,
  declaration_accepted INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'OPEN',
  created_at TEXT NOT NULL,
  reviewed_at TEXT,
  reviewed_by TEXT
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target_id TEXT NOT NULL,
  details TEXT NOT NULL,
  timestamp TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS app_kv (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
