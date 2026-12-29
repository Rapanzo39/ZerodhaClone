const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getPositions } = require("../controllers/positionController");

router.get("/allPositions", authMiddleware, getPositions);

module.exports = router;