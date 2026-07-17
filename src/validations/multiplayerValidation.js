const Joi = require("joi");

const multiplayerQuerySchema = Joi.object({
  limit: Joi.number().integer().min(1).max(100).default(25),
  offset: Joi.number().integer().min(0).default(0),
  mode: Joi.string().max(40),
  status: Joi.string().valid("open", "active", "closed", "completed")
});

module.exports = { multiplayerQuerySchema };