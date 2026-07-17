const express = require("express");
const auth = require("../middleware/auth");
const { requireRole } = require("../middleware/auth");
const { getAdminSummary } = require("../controllers/adminController");

const router = express.Router();

router.get("/summary", auth, requireRole("admin"), getAdminSummary);

module.exports = router;
