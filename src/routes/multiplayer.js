const express = require("express");
const { listRooms } = require("../controllers/multiplayerController");

const router = express.Router();

router.get("/rooms", listRooms);

module.exports = router;
