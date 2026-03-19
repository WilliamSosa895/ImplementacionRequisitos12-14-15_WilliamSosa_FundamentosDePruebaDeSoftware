CREATE TABLE IF NOT EXISTS audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type VARCHAR(100) NOT NULL,
  user_id UUID NULL REFERENCES users(id),
  account_reference VARCHAR(255) NULL,
  ip_address VARCHAR(64) NULL,
  user_agent TEXT NULL,
  outcome VARCHAR(20) NOT NULL,
  reason_code VARCHAR(100) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
