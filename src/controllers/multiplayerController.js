const multiplayerModel = require("../models/multiplayerModel");
const { multiplayerQuerySchema } = require("../validations/multiplayerValidation");

const DEFAULT_LIMIT = 25;

const listRooms = async (req, res) => {
  try {
    const { value, error } = multiplayerQuerySchema.validate(req.query, { stripUnknown: true });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const limit = value.limit || DEFAULT_LIMIT;
    const offset = value.offset || 0;
    const filter = {};

    if (value.mode) filter.mode = value.mode;
    if (value.status) filter.status = value.status;

    const [items, total] = await Promise.all([
      multiplayerModel.findMany(filter, { limit, offset }),
      multiplayerModel.countDocuments(filter)
    ]);

    return res.json({ items, total, limit, offset });
  } catch (error) {
    console.error("listRooms error", error);
    return res.status(500).json({ error: "Failed to list multiplayer rooms" });
  }
};

module.exports = { listRooms };
