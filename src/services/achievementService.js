const pool = require("../config/db");

const listAchievements = async ({ limit = 100, offset = 0 } = {}) => {
  const [rows] = await pool.query(
    `SELECT id, title, description, xp_reward
     FROM achievements
     ORDER BY xp_reward DESC, title ASC
     LIMIT ? OFFSET ?`,
    [parseInt(limit, 10), parseInt(offset, 10)]
  );

  return rows;
};

const countAchievements = async () => {
  const [rows] = await pool.query("SELECT COUNT(*) AS cnt FROM achievements");
  return rows[0]?.cnt || 0;
};

module.exports = { listAchievements, countAchievements };