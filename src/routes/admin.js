const express = require("express");
const auth = require("../middleware/auth");
const { getAdminSummary } = require("../controllers/adminController");

const router = express.Router();

router.get("/summary", auth, getAdminSummary);

module.exports = router;
