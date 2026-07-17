const achievementService = require("../services/achievementService");

const DEFAULT_LIMIT = 100;

const listAchievements = async (req, res) => {
  try {
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || DEFAULT_LIMIT));
    const offset = Math.max(0, parseInt(req.query.offset, 10) || 0);

    const [items, total] = await Promise.all([
      achievementService.listAchievements({ limit, offset }),
      achievementService.countAchievements()
    ]);

    return res.json({ items, total, limit, offset });
  } catch (error) {
    console.error("listAchievements error", error);
    return res.status(500).json({ error: "Failed to fetch achievements" });
  }
};

module.exports = { listAchievements };
