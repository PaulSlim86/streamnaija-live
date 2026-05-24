const WatchHistory = require("../models/WatchHistory");

const saveProgress = async (req, res) => {
  try {
    const { movieId, progress, completed } = req.body;

    let history = await WatchHistory.findOne({
      user: req.user.id,
      movie: movieId,
    });

    if (history) {
      history.progress = progress;
      history.completed = completed;
      history.lastWatched = Date.now();

      await history.save();
    } else {
      history = await WatchHistory.create({
        user: req.user.id,
        movie: movieId,
        progress,
        completed,
      });
    }

    res.status(200).json(history);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getContinueWatching = async (req, res) => {
  try {
    const history = await WatchHistory.find({
      user: req.user.id,
      completed: false,
    })
      .populate("movie")
      .sort({ lastWatched: -1 });

    res.status(200).json(history);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  saveProgress,
  getContinueWatching,
};