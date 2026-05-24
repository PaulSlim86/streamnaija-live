const WatchSession = require("../models/WatchSession");
const User = require("../models/User");

const startSession = async (req, res) => {
  try {
    const { movieId } = req.body;

    const session =
      await WatchSession.create({
        user: req.user.id,
        movie: movieId,
      });

    res.status(201).json(session);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const heartbeat = async (req, res) => {
  try {
    const session =
      await WatchSession.findById(
        req.params.sessionId
      );

    if (!session) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    if (!session.active) {
      return res.status(400).json({
        message: "Session inactive",
      });
    }

    const user = await User.findById(
      session.user
    );

    // Deduct 1 minute
    user.watchMinutesRemaining -= 1;

    // Stop subscription at 0
    if (user.watchMinutesRemaining <= 0) {
      user.watchMinutesRemaining = 0;
      user.subscriptionActive = false;

      session.active = false;
    }

    await user.save();

    session.lastHeartbeat = Date.now();

    await session.save();

    res.status(200).json({
      message: "Heartbeat received",
      watchMinutesRemaining:
        user.watchMinutesRemaining,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  startSession,
  heartbeat,
};