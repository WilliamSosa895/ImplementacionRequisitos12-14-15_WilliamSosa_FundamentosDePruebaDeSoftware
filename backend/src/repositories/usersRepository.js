import { pool } from './db.js';

const findActiveUserByEmail = async (email) => {
  const query = `
    SELECT id, email, is_active
    FROM users
    WHERE email = $1 AND is_active = true
    LIMIT 1
  `;
  const result = await pool.query(query, [email]);
  return result.rows[0] || null;
};

const findActiveUserById = async (userId) => {
  const query = `
    SELECT id, email, is_active
    FROM users
    WHERE id = $1 AND is_active = true
    LIMIT 1
  `;
  const result = await pool.query(query, [userId]);
  return result.rows[0] || null;
};

const updateUserPassword = async (client, userId, passwordHash) => {
  const query = `
    UPDATE users
    SET password_hash = $2, updated_at = NOW()
    WHERE id = $1
  `;
  await client.query(query, [userId, passwordHash]);
};

export { findActiveUserByEmail, findActiveUserById, updateUserPassword };
