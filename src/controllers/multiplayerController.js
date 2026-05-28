const listRooms = async (_req, res) => {
  return res.json({ rooms: [], message: "Multiplayer rooms placeholder" });
};

module.exports = { listRooms };
