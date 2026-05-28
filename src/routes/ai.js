const express = require("express");
const { getAssistant } = require("../controllers/aiController");

const router = express.Router();

router.get("/assistant", getAssistant);

module.exports = router;
