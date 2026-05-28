const pool = require("../config/db");

const saveToken = async ({ userId, token, expiresAt }) => {
  const [result] = await pool.query(
    "INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)",
    [userId, token, expiresAt]
  );
  return { id: result.insertId, userId, token, expiresAt };
};

const findByToken = async (token) => {
  const [rows] = await pool.query("SELECT * FROM refresh_tokens WHERE token = ? LIMIT 1", [token]);
  return rows[0];
};

const revokeToken = async (token) => {
  await pool.query("UPDATE refresh_tokens SET revoked = TRUE WHERE token = ?", [token]);
};

const revokeAllForUser = async (userId) => {
  await pool.query("UPDATE refresh_tokens SET revoked = TRUE WHERE user_id = ?", [userId]);
};

const deleteExpiredTokens = async () => {
  await pool.query("DELETE FROM refresh_tokens WHERE expires_at IS NOT NULL AND expires_at < NOW()");
};

module.exports = { saveToken, findByToken, revokeToken, revokeAllForUser };
