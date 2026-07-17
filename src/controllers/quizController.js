/**
 * Quiz controller
 * - listQuizzes: returns paginated list of quizzes
 * - getQuiz: returns a single quiz by id
 *
 * Lazy-requires models/validations so missing files won't break app startup.
 */

const DEFAULT_PAGE_SIZE = 20;

const listQuizzes = async (req, res) => {
  try {
    let Quiz;
    try {
      Quiz = require('../models/quizModel');
    } catch (e) {
      console.warn('quizModel not found; returning placeholder list');
      return res.json({ items: [], total: 0, page: 1, pageSize: DEFAULT_PAGE_SIZE, message: 'Quiz model not implemented yet' });
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const pageSize = Math.min(100, Math.max(1, parseInt(req.query.pageSize, 10) || DEFAULT_PAGE_SIZE));

    const filter = {};
    if (req.query.topic) filter.topic = req.query.topic;

    const [items, total] = await Promise.all([
      Quiz.find(filter).skip((page - 1) * pageSize).limit(pageSize).lean(),
      Quiz.countDocuments(filter)
    ]);

    return res.json({ items, total, page, pageSize });
  } catch (err) {
    console.error('listQuizzes error', err);
    return res.status(500).json({ error: 'Failed to list quizzes' });
  }
};

const getQuiz = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ error: 'Quiz id is required' });

    let Quiz;
    try {
      Quiz = require('../models/quizModel');
    } catch (e) {
      console.warn('quizModel not found; cannot fetch quiz');
      return res.status(501).json({ error: 'Quiz model not implemented yet' });
    }

    const quiz = await Quiz.findById(id).lean();
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    return res.json({ item: quiz });
  } catch (err) {
    console.error('getQuiz error', err);
    return res.status(500).json({ error: 'Failed to fetch quiz' });
  }
};

module.exports = { listQuizzes, getQuiz };
