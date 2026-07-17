const adminService = require("../services/adminService");

const getAdminSummary = async (_req, res) => {
  try {
    const summary = await adminService.getAdminSummary();
    return res.json({ summary });
  } catch (error) {
    console.error("getAdminSummary error", error);
    return res.status(500).json({ error: "Failed to fetch admin summary" });
  }
};

module.exports = { getAdminSummary };
