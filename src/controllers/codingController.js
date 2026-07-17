const codingService = require("../services/codingService");
const { codingQuerySchema, codingIdParamSchema } = require("../validations/codingValidation");

const listChallenges = async (req, res) => {
  try {
    const { value, error } = codingQuerySchema.validate(req.query, { stripUnknown: true });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const result = await codingService.listChallenges(value);
    return res.json(result);
  } catch (error) {
    console.error("listChallenges error", error);
    return res.status(500).json({ error: "Failed to list coding challenges" });
  }
};

const getChallenge = async (req, res) => {
  try {
    const { error } = codingIdParamSchema.validate(req.params, { stripUnknown: true });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const challenge = await codingService.getChallengeById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ error: "Challenge not found" });
    }

    return res.json({ item: challenge });
  } catch (error) {
    console.error("getChallenge error", error);
    return res.status(500).json({ error: "Failed to fetch coding challenge" });
  }
};

module.exports = { listChallenges, getChallenge };
