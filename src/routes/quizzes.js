const express = require("express");
const { listQuizzes, getQuiz } = require("../controllers/quizController");

const router = express.Router();

router.get("/", listQuizzes);
router.get("/:id", getQuiz);

module.exports = router;
