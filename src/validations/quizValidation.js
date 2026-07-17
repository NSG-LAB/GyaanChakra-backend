const Joi = require('joi');

const quizQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(100).default(20),
  topic: Joi.alternatives().try(Joi.number().integer().min(1), Joi.string()),
  difficulty: Joi.string().valid('easy', 'medium', 'hard')
});

module.exports = { quizQuerySchema };