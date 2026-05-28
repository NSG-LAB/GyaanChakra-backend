const getProfile = async (_req, res) => {
  return res.json({ profile: null, message: "Profile placeholder" });
};

module.exports = { getProfile };
