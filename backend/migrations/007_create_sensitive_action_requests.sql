CREATE TABLE IF NOT EXISTS sensitive_action_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NULL REFERENCES users(id) ON DELETE SET NULL,
  challenge_id UUID NULL REFERENCES identity_verification_challenges(id) ON DELETE SET NULL,
  action_type VARCHAR(64) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'pending',
  reason_code VARCHAR(128) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  resolved_at TIMESTAMP NULL
);

CREATE INDEX IF NOT EXISTS idx_sensitive_action_requests_status
  ON sensitive_action_requests (status, created_at DESC);