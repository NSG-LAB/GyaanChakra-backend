const quizService = require('../services/quizService');
const { quizQuerySchema, quizIdParamSchema } = require('../validations/quizValidation');

const listQuizzes = async (req, res) => {
  try {
    const { value, error } = quizQuerySchema.validate(req.query, { stripUnknown: true });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const result = await quizService.listQuizzes(value);
    return res.json(result);
  } catch (err) {
    console.error('listQuizzes error', err);
    return res.status(500).json({ error: 'Failed to list quizzes' });
  }
};

const getQuiz = async (req, res) => {
  try {
    const id = req.params.id;

    const { error } = quizIdParamSchema.validate({ id }, { stripUnknown: true });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const quiz = await quizService.getQuizById(id);
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    return res.json({ item: quiz });
  } catch (err) {
    console.error('getQuiz error', err);
    return res.status(500).json({ error: 'Failed to fetch quiz' });
  }
};

module.exports = { listQuizzes, getQuiz };
