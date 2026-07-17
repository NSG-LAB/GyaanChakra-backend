const Joi = require('joi');
const { paginationQuerySchema } = require('./common');

const quizQuerySchema = paginationQuerySchema.keys({
  topic: Joi.alternatives().try(Joi.number().integer().min(1), Joi.string()),
  difficulty: Joi.string().valid('easy', 'medium', 'hard')
});

const quizIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required()
});

module.exports = { quizQuerySchema, quizIdParamSchema };