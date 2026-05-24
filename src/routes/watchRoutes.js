const express = require("express");

const {
  saveProgress,
  getContinueWatching,
} = require("../controllers/watchController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/progress",
  protect,
  saveProgress
);

router.get(
  "/continue",
  protect,
  getContinueWatching
);

module.exports = router;