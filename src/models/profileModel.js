const pool = require('../config/db');

const findByUserId = async (userId) => {
  const [rows] = await pool.query(
    `SELECT id, name, email, role, created_at FROM users WHERE id = ? LIMIT 1`,
    [userId]
  );
  return rows[0];
};

module.exports = { findByUserId };