const leaderboardModel = require("../models/leaderboardModel");

const DEFAULT_LIMIT = 50;

const getLeaderboard = async ({ limit = DEFAULT_LIMIT, offset = 0, timeframe = "all" } = {}) => {
  const [items, total] = await Promise.all([
    leaderboardModel.getEntries({ timeframe, limit, offset }),
    leaderboardModel.countEntries({ timeframe })
  ]);

  return { items, total, limit, offset, timeframe };
};

module.exports = { getLeaderboard, DEFAULT_LIMIT };