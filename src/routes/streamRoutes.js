const express = require("express");

const {
  streamVideo,
  getStreamKey,
} = require("../controllers/streamController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
  "/key",
  protect,
  getStreamKey,
);

router.get("/:filename", streamVideo);

module.exports = router;