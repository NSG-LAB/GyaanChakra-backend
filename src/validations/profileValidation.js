const Joi = require('joi');

const profileIdParam = Joi.object({
  id: Joi.number().integer().positive().required()
});

module.exports = { profileIdParam };