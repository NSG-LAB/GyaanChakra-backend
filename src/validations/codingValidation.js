const Joi = require("joi");
const { paginationQuerySchema } = require("./common");

const codingQuerySchema = paginationQuerySchema.keys({
  difficulty: Joi.string().valid("easy", "medium", "hard"),
  language: Joi.string().max(30)
});

const codingIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required()
});

module.exports = { codingQuerySchema, codingIdParamSchema };