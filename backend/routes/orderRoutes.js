const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  getOrders,
  newOrder,
} = require("../controllers/orderController");

// Get Orders
router.get("/allOrders/", authMiddleware, getOrders);

// Buy / Sell Order
router.post("/newOrder", authMiddleware, newOrder);

module.exports = router;