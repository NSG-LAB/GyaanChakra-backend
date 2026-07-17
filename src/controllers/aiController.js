const aiService = require("../services/aiService");

const getAssistant = async (req, res) => {
  try {
    const prompt = req.body?.prompt || req.query?.prompt || "";
    const context = req.body?.context || req.query?.context || {};
    const response = await aiService.getAssistantResponse({ prompt, context });
    return res.json(response);
  } catch (error) {
    console.error("getAssistant error", error);
    return res.status(500).json({ error: "Failed to generate assistant response" });
  }
};

module.exports = { getAssistant };
