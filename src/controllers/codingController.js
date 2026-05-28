const listChallenges = async (_req, res) => {
  return res.json({ items: [], message: "Coding challenges placeholder" });
};

const getChallenge = async (_req, res) => {
  return res.json({ item: null, message: "Challenge detail placeholder" });
};

module.exports = { listChallenges, getChallenge };
