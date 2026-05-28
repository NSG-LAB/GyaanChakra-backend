const getAnalytics = async (_req, res) => {
  return res.json({ metrics: {}, message: "Analytics placeholder" });
};

module.exports = { getAnalytics };
