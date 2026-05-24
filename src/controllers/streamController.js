const fs = require("fs");
const path = require("path");
const User = require("../models/User");
const { v4: uuidv4 } = require("uuid");

const streamVideo = (req, res) => {
  const videoPath = path.join(
    __dirname,
    "../../uploads",
    req.params.filename
  );

  if (!fs.existsSync(videoPath)) {
    return res.status(404).json({
      message: "Video not found",
    });
  }

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;

  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);

    const end = parts[1]
      ? parseInt(parts[1], 10)
      : fileSize - 1;

    const chunkSize = end - start + 1;

    const file = fs.createReadStream(videoPath, {
      start,
      end,
    });

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": "video/mp4",
    });

    file.pipe(res);

  } else {
    res.writeHead(200, {
      "Content-Length": fileSize,
      "Content-Type": "video/mp4",
    });

    fs.createReadStream(videoPath).pipe(res);
  }
};

const getStreamKey = async (req, res) => {
  try {
    let user = await User.findById(
      req.user._id
    );

    if (!user.streamKey) {
      user.streamKey = uuidv4();
      await user.save();
    }

    res.status(200).json({
      streamKey: user.streamKey,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  streamVideo,
  getStreamKey,
};