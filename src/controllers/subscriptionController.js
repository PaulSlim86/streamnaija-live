const User = require("../models/User");

const activateSubscription = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const minutes = 30 * 24 * 60;

    user.subscriptionActive = true;

    user.watchMinutesRemaining += minutes;

    await user.save();

    res.status(200).json({
      message: "Subscription activated",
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
  activateSubscription,
};