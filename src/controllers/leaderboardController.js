/**
 * Leaderboard controller
 * - getLeaderboard: returns ordered leaderboard with pagination and optional timeframe
 *
 * Uses lazy requires so missing model files don't break startup.
 */

const DEFAULT_LIMIT = 50;

const getLeaderboard = async (req, res) => {
  try {
    let Leaderboard;
    try {
      Leaderboard = require('../models/leaderboardModel');
    } catch (e) {
      console.warn('leaderboardModel not found; returning placeholder leaderboard');
      return res.json({ items: [], total: 0, limit: DEFAULT_LIMIT, message: 'Leaderboard model not implemented yet' });
    }

    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || DEFAULT_LIMIT));
    const offset = Math.max(0, parseInt(req.query.offset, 10) || 0);
    const timeframe = req.query.timeframe || 'all'; // e.g., 'daily', 'weekly', 'monthly', 'all'

    const [items, total] = await Promise.all([
      Leaderboard.getEntries({ timeframe, limit, offset }),
      Leaderboard.countEntries({ timeframe })
    ]);

    return res.json({ items, total, limit, offset, timeframe });
  } catch (err) {
    console.error('getLeaderboard error', err);
    return res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
};

module.exports = { getLeaderboard };
