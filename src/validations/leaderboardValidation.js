const Joi = require('joi');
const { offsetLimitQuerySchema } = require('./common');

const leaderboardQuerySchema = offsetLimitQuerySchema.keys({
  timeframe: Joi.string().valid('daily', 'weekly', 'monthly', 'all').default('all')
});

module.exports = { leaderboardQuerySchema };