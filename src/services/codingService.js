const codingModel = require("../models/codingModel");

const DEFAULT_PAGE_SIZE = 20;

const listChallenges = async ({ page = 1, pageSize = DEFAULT_PAGE_SIZE, difficulty, language } = {}) => {
  const filter = {};

  if (difficulty) filter.difficulty = difficulty;
  if (language) filter.language = language;

  const [items, total] = await Promise.all([
    codingModel.findMany(filter, { limit: pageSize, offset: (page - 1) * pageSize }),
    codingModel.countDocuments(filter)
  ]);

  return { items, total, page, pageSize };
};

const getChallengeById = async (id) => codingModel.findById(id);

module.exports = { listChallenges, getChallengeById, DEFAULT_PAGE_SIZE };