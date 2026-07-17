const quizModel = require("../models/quizModel");

const DEFAULT_PAGE_SIZE = 20;

const listQuizzes = async ({ page = 1, pageSize = DEFAULT_PAGE_SIZE, topic, difficulty } = {}) => {
  const filter = {};

  if (topic !== undefined) filter.topic = topic;
  if (difficulty) filter.difficulty = difficulty;

  const [items, total] = await Promise.all([
    quizModel.findMany(filter, { limit: pageSize, offset: (page - 1) * pageSize }),
    quizModel.countDocuments(filter)
  ]);

  return { items, total, page, pageSize };
};

const getQuizById = async (id) => quizModel.findById(id);

module.exports = { listQuizzes, getQuizById, DEFAULT_PAGE_SIZE };