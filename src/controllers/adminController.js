const getAdminSummary = async (_req, res) => {
  return res.json({ status: "ready", message: "Admin summary placeholder" });
};

module.exports = { getAdminSummary };
