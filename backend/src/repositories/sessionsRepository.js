const invalidateActiveSessionsByUser = async (client, userId) => {
  const query = `
    UPDATE sessions
    SET is_active = false,
        revoked_at = NOW()
    WHERE user_id = $1
      AND is_active = true
  `;
  await client.query(query, [userId]);
};

export { invalidateActiveSessionsByUser };
