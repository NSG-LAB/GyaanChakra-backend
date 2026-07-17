const buildFallbackSuggestions = (prompt) => {
  const normalizedPrompt = (prompt || "").trim().toLowerCase();

  if (!normalizedPrompt) {
    return [
      "Tell me the topic, and I will suggest a study path.",
      "Try asking for quiz help, coding help, or a revision plan."
    ];
  }

  if (normalizedPrompt.includes("quiz")) {
    return [
      "Review the topic summary before retrying the quiz.",
      "Focus on wrong answers first, then retake with a shorter timer."
    ];
  }

  if (normalizedPrompt.includes("code") || normalizedPrompt.includes("coding")) {
    return [
      "Break the problem into input, output, and edge cases.",
      "Write a brute-force version first, then optimize it."
    ];
  }

  return [
    "Start with the core concept, then test yourself with one small exercise.",
    "If you want, I can turn this into a step-by-step practice plan."
  ];
};

const getAssistantResponse = async ({ prompt = "", context = {} } = {}) => {
  const suggestions = buildFallbackSuggestions(prompt);

  return {
    message: prompt ? `Fallback guidance for: ${prompt}` : "Fallback guidance for your request",
    suggestions,
    context,
    source: "fallback"
  };
};

module.exports = { getAssistantResponse };