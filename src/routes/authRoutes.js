const express = require("express");

const {
  registerUser,
  loginUser,
  getProfile,
} = require("../controllers/authController");

const { 
    protect,
    admin,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
router.get("/admin", protect, admin, (req, res) => {
  res.json({ message: "Welcome Admin" });
});

module.exports = router;