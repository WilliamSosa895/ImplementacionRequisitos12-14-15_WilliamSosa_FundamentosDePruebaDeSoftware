CREATE TABLE IF NOT EXISTS verification_audit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NULL REFERENCES users(id) ON DELETE SET NULL,
  challenge_id UUID NULL REFERENCES identity_verification_challenges(id) ON DELETE SET NULL,
  action_request_id UUID NULL REFERENCES sensitive_action_requests(id) ON DELETE SET NULL,
  event_type VARCHAR(64) NOT NULL,
  action_type VARCHAR(64) NOT NULL,
  outcome VARCHAR(32) NOT NULL,
  reason_code VARCHAR(128) NULL,
  ip_address VARCHAR(64) NOT NULL,
  user_agent TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_verification_audit_events_created
  ON verification_audit_events (created_at DESC);