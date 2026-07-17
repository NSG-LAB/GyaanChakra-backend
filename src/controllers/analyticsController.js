const analyticsService = require("../services/analyticsService");

const getAnalytics = async (_req, res) => {
  try {
    const metrics = await analyticsService.getAnalyticsMetrics();
    return res.json({ metrics });
  } catch (error) {
    console.error("getAnalytics error", error);
    return res.status(500).json({ error: "Failed to fetch analytics" });
  }
};

module.exports = { getAnalytics };
