const io = require("socket.io-client");

const socket = io("http://localhost:5000");

socket.emit(
  "joinStream",
  "teststream"
);

socket.on("newMessage", (data) => {
  console.log(
    `${data.username}: ${data.message}`
  );
});

// send test message
setTimeout(() => {
  socket.emit("sendMessage", {
    streamKey: "teststream",
    username: "Paul",
    message: "Hello livestream!",
  });
}, 2000);