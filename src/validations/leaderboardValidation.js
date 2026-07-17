const Joi = require('joi');

const leaderboardQuery = Joi.object({
  limit: Joi.number().integer().min(1).max(100).default(50),
  offset: Joi.number().integer().min(0).default(0),
  timeframe: Joi.string().valid('daily','weekly','monthly','all').default('all')
});

module.exports = { leaderboardQuery };