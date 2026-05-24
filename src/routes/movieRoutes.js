const express = require("express");

const {
  createMovie,
  getMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");

const {
  protect,
  admin,
} = require("../middleware/authMiddleware");

const router = express.Router();


// Public Routes
router.get("/", getMovies);

router.get("/:id", getMovieById);


// Admin Routes
router.post("/", protect, admin, createMovie);

router.put("/:id", protect, admin, updateMovie);

router.delete("/:id", protect, admin, deleteMovie);


module.exports = router;