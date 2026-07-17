const pool = require('../config/db');

const getEntries = async ({ timeframe = 'all', limit = 50, offset = 0 } = {}) => {
  // timeframe currently ignored; could be used to filter by updated_at
  const [rows] = await pool.query(
    `SELECT l.*, u.name AS user_name FROM leaderboard l JOIN users u ON u.id = l.user_id ORDER BY l.rank_position ASC LIMIT ? OFFSET ?`,
    [parseInt(limit, 10), parseInt(offset, 10)]
  );
  return rows;
};

const countEntries = async ({ timeframe = 'all' } = {}) => {
  const [rows] = await pool.query('SELECT COUNT(*) AS cnt FROM leaderboard');
  return rows[0].cnt || 0;
};

module.exports = { getEntries, countEntries };