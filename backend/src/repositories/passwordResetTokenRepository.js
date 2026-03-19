const insertResetToken = async (client, { userId, tokenHash, expiresAt, ip, userAgent }) => {
  const query = `
    INSERT INTO password_reset_tokens (id, user_id, token_hash, expires_at, used_at, revoked_at, created_at, request_ip, request_user_agent)
    VALUES (gen_random_uuid(), $1, $2, $3, NULL, NULL, NOW(), $4, $5)
  `;
  await client.query(query, [userId, tokenHash, expiresAt, ip, userAgent]);
};

const consumeValidToken = async (client, tokenHash) => {
  const query = `
    UPDATE password_reset_tokens
    SET used_at = NOW()
    WHERE token_hash = $1
      AND used_at IS NULL
      AND revoked_at IS NULL
      AND expires_at > NOW()
    RETURNING user_id
  `;
  const result = await client.query(query, [tokenHash]);
  return result.rows[0] || null;
};

const findValidToken = async (client, tokenHash) => {
  const query = `
    SELECT user_id
    FROM password_reset_tokens
    WHERE token_hash = $1
      AND used_at IS NULL
      AND revoked_at IS NULL
      AND expires_at > NOW()
    ORDER BY created_at DESC
    LIMIT 1
  `;
  const result = await client.query(query, [tokenHash]);
  return result.rows[0] || null;
};

const revokeAllActiveTokensByUser = async (client, userId) => {
  const query = `
    UPDATE password_reset_tokens
    SET revoked_at = NOW()
    WHERE user_id = $1
      AND used_at IS NULL
      AND revoked_at IS NULL
  `;
  await client.query(query, [userId]);
};

export { insertResetToken, consumeValidToken, findValidToken, revokeAllActiveTokensByUser };
