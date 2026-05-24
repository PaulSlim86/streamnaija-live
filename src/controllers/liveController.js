const activeStreams = require("../services/liveStreams");

const getLiveChannels = async (req, res) => {
  try {
    const channels = Array.from(
  activeStreams.entries()
).map(([streamKey, stream]) => ({
  streamKey,

  userId: stream.userId,

  name: stream.name,

  startedAt: stream.startedAt,

  viewers: stream.viewers.size,
}));

    res.status(200).json(channels);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getLiveChannels,
};