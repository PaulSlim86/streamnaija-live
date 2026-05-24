const NodeMediaServer = require("node-media-server");
const activeStreams = require("../services/liveStreams");
const User = require("../models/User");

const config = {
  rtmp: {
    port: 1945,
    chunk_size: 60000,
    gop_cache: true,
    ping: 30,
    ping_timeout: 60,
  },

  http: {
    port: 8001,
    mediaroot: 
         "C:/projects/streamnaija-api/media",
    allow_origin: "*",
  },

  trans: {
    ffmpeg:
      "C:/ffmpeg/ffmpeg-8.1.1-essentials_build/bin/ffmpeg.exe",

    tasks: [
      {
        app: "live",
        hls: true,

        hlsFlags:
          "[hls_time=2:hls_list_size=3:hls_flags=delete_segments]",
      },
    ],
  },
};

const nms = new NodeMediaServer(config);

nms.on("postPublish", async (id, StreamPath) => {
  const streamKey = StreamPath.split("/")[2];

  const user = await User.findOne({
    streamKey,
  });

  if (user) {
    activeStreams.set(streamKey, {
  userId: user._id,
  name: user.name,
  startedAt: new Date(),

  viewers: new Map(),
});

    console.log(`${user.name} is LIVE`);
  }

  nms.on("donePublish", async (id, StreamPath) => {
  const streamKey = StreamPath.split("/")[2];

  activeStreams.delete(streamKey);

  console.log(`Stream ended: ${streamKey}`);
});
});

module.exports = nms;