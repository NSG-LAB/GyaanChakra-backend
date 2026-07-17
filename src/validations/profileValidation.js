const Joi = require('joi');

const profileIdParam = Joi.object({
  id: Joi.number().integer().required()
});

module.exports = { profileIdParam };