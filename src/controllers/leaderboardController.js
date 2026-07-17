const leaderboardService = require('../services/leaderboardService');
const { leaderboardQuerySchema } = require('../validations/leaderboardValidation');

const getLeaderboard = async (req, res) => {
  try {
    const { value, error } = leaderboardQuerySchema.validate(req.query, { stripUnknown: true });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const result = await leaderboardService.getLeaderboard(value);
    return res.json(result);
  } catch (err) {
    console.error('getLeaderboard error', err);
    return res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
};

module.exports = { getLeaderboard };
