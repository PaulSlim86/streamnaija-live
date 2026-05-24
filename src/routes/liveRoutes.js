const express = require("express");

const router = express.Router();

const {
  getLiveChannels,
} = require("../controllers/liveController");

router.get("/channels", getLiveChannels);

module.exports = router;