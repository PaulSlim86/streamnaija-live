const express = require("express");

const router = express.Router();

const {
  joinStream,
} = require("../controllers/viewerController");

router.post(
  "/:streamKey",
  joinStream
);

module.exports = router;