import { pool } from './db.js';

const findUserByEmail = async (email, client = pool) => {
  const query = `
    SELECT id, email
    FROM users
    WHERE email = $1
    LIMIT 1
  `;
  const result = await client.query(query, [email]);
  return result.rows[0] || null;
};

const createUser = async (client, { email, passwordHash }) => {
  const query = `
    INSERT INTO users (email, password_hash, is_active, active)
    VALUES ($1, $2, TRUE, TRUE)
    RETURNING id, email, active, created_at
  `;

  const result = await client.query(query, [email, passwordHash]);
  return result.rows[0];
};

export { findUserByEmail, createUser };
