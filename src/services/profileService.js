const profileModel = require("../models/profileModel");

const getProfileByUserId = async (userId) => profileModel.findByUserId(userId);

module.exports = { getProfileByUserId };