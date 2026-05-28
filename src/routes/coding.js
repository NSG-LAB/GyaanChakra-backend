const express = require("express");
const { listChallenges, getChallenge } = require("../controllers/codingController");

const router = express.Router();

router.get("/", listChallenges);
router.get("/:id", getChallenge);

module.exports = router;
