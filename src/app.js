const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const movieRoutes = require("./routes/movieRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const streamRoutes = require("./routes/streamRoutes");
const watchRoutes = require("./routes/watchRoutes");
const subscriptionRoutes = require("./routes/subscriptionRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const liveRoutes = require("./routes/liveRoutes");
const viewerRoutes = require("./routes/viewerRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/stream", streamRoutes);
app.use("/api/watch", watchRoutes);
app.use("/api/subscription", subscriptionRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/live", liveRoutes);
app.use("/api/view", viewerRoutes);

app.get("/", (req, res) => {
  res.json({ message: "StreamNaija API running..." });
});

module.exports = app;