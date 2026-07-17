const pool = require("../config/db");

const getAdminSummary = async () => {
  const [rows] = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM users) AS totalUsers,
      (SELECT COUNT(*) FROM quizzes) AS totalQuizzes,
      (SELECT COUNT(*) FROM coding_challenges) AS totalCodingChallenges,
      (SELECT COUNT(*) FROM multiplayer_rooms) AS totalRooms,
      (SELECT COUNT(*) FROM achievements) AS totalAchievements,
      (SELECT COUNT(*) FROM quiz_results) AS totalQuizResults,
      (SELECT COUNT(*) FROM refresh_tokens WHERE revoked = FALSE) AS activeRefreshTokens
  `);

  const summary = rows[0] || {};

  return {
    totalUsers: Number(summary.totalUsers) || 0,
    totalQuizzes: Number(summary.totalQuizzes) || 0,
    totalCodingChallenges: Number(summary.totalCodingChallenges) || 0,
    totalRooms: Number(summary.totalRooms) || 0,
    totalAchievements: Number(summary.totalAchievements) || 0,
    totalQuizResults: Number(summary.totalQuizResults) || 0,
    activeRefreshTokens: Number(summary.activeRefreshTokens) || 0
  };
};

module.exports = { getAdminSummary };