const activeStreams = require("../services/liveStreams");

const joinStream = async (req, res) => {
  try {
    const { streamKey } = req.params;

    const stream =
      activeStreams.get(streamKey);

    if (!stream) {
      return res.status(404).json({
        message: "Stream offline",
      });
    }

    const viewerId =
      req.ip + req.headers["user-agent"];

    stream.viewers.set(viewerId, Date.now());

    res.status(200).json({
      viewers: stream.viewers.size,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  joinStream,
};