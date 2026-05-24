require("dotenv").config();

const http = require("http");

const { Server } = require("socket.io");

const app = require("./src/app");

const connectDB = require("./src/config/database");

const nms = require("./src/config/liveStream");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const viewers = {};

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("joinStream", (streamKey) => {
  socket.join(streamKey);

  if (!viewers[streamKey]) {
    viewers[streamKey] = 0;
  }

  viewers[streamKey]++;

  io.to(streamKey).emit(
    "viewerUpdate",
    viewers[streamKey]
  );

  socket.streamKey = streamKey;

  console.log(
    `Joined stream: ${streamKey}`
  );
});

  socket.on("sendMessage", (data) => {
    io.to(data.streamKey).emit(
      "newMessage",
      {
        username: data.username,
        message: data.message,
      }
    );
  });

  socket.on("disconnect", () => {
  const streamKey = socket.streamKey;

  if (
    streamKey &&
    viewers[streamKey]
  ) {
    viewers[streamKey]--;

    io.to(streamKey).emit(
      "viewerUpdate",
      viewers[streamKey]
    );
  }

  console.log("User disconnected");
  });
});

connectDB();

nms.run();

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});