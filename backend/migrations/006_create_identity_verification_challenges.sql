CREATE TABLE IF NOT EXISTS identity_verification_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NULL REFERENCES users(id) ON DELETE SET NULL,
  account_identifier VARCHAR(320) NOT NULL,
  action_type VARCHAR(64) NOT NULL,
  channel VARCHAR(32) NOT NULL DEFAULT 'EMAIL',
  code_hash CHAR(64) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  max_attempts INTEGER NOT NULL DEFAULT 5,
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  used_at TIMESTAMP NULL,
  blocked_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  request_ip VARCHAR(64) NULL,
  request_user_agent TEXT NULL
);

CREATE INDEX IF NOT EXISTS idx_identity_verification_challenges_account
  ON identity_verification_challenges (account_identifier, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_identity_verification_challenges_expires
  ON identity_verification_challenges (expires_at);