CREATE TABLE IF NOT EXISTS verification_rate_limit_windows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scope_type VARCHAR(16) NOT NULL,
  scope_key VARCHAR(320) NOT NULL,
  window_start TIMESTAMP NOT NULL,
  window_end TIMESTAMP NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  CONSTRAINT verification_rate_limit_windows_scope_type_check
    CHECK (scope_type IN ('ACCOUNT', 'IP'))
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_verification_rate_limit_windows_active
  ON verification_rate_limit_windows (scope_type, scope_key, window_start);