const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getHoldings } = require("../controllers/holdingController");

router.get("/allHoldings", authMiddleware, getHoldings);

module.exports = router;