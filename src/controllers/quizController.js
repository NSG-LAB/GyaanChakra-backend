const listQuizzes = async (_req, res) => {
  return res.json({ items: [], message: "Quiz list placeholder" });
};

const getQuiz = async (_req, res) => {
  return res.json({ item: null, message: "Quiz detail placeholder" });
};

module.exports = { listQuizzes, getQuiz };
