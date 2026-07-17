const pool = require("../config/db");

const normalizeNumber = (value) => {
  if (value === null || value === undefined) return 0;
  const numericValue = Number(value);
  if (Number.isNaN(numericValue)) return 0;
  return Math.round(numericValue * 10) / 10;
};

const getAnalyticsMetrics = async () => {
  const [rows] = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM users) AS totalUsers,
      (SELECT COUNT(*) FROM quizzes) AS totalQuizzes,
      (SELECT COUNT(*) FROM quiz_results) AS totalQuizResults,
      COALESCE((SELECT ROUND(AVG(score), 1) FROM quiz_results), 0) AS averageQuizScore,
      COALESCE((SELECT ROUND(AVG(time_taken), 1) FROM quiz_results), 0) AS averageQuizTimeTaken,
      COALESCE((SELECT ROUND(AVG(progress_percent), 1) FROM progress_tracking), 0) AS averageProgressPercent,
      (SELECT COUNT(*) FROM achievements) AS totalAchievements,
      (SELECT COUNT(*) FROM leaderboard) AS leaderboardEntries,
      COALESCE((SELECT MAX(xp_total) FROM leaderboard), 0) AS topXpTotal
  `);

  const metrics = rows[0] || {};

  return {
    totalUsers: Number(metrics.totalUsers) || 0,
    totalQuizzes: Number(metrics.totalQuizzes) || 0,
    totalQuizResults: Number(metrics.totalQuizResults) || 0,
    averageQuizScore: normalizeNumber(metrics.averageQuizScore),
    averageQuizTimeTaken: normalizeNumber(metrics.averageQuizTimeTaken),
    averageProgressPercent: normalizeNumber(metrics.averageProgressPercent),
    totalAchievements: Number(metrics.totalAchievements) || 0,
    leaderboardEntries: Number(metrics.leaderboardEntries) || 0,
    topXpTotal: Number(metrics.topXpTotal) || 0
  };
};

module.exports = { getAnalyticsMetrics };