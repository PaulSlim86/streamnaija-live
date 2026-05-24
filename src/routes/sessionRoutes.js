const express = require("express");

const {
  startSession,
  heartbeat,
} = require("../controllers/sessionController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/start",
  protect,
  startSession
);

router.post(
  "/heartbeat/:sessionId",
  protect,
  heartbeat
);

module.exports = router;