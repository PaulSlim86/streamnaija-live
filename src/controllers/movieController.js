const Movie = require("../models/Movie");

const createMovie = async (req, res) => {
  try {
    const movie = await Movie.create({
      ...req.body,
      uploadedBy: req.user._id,
    });

    res.status(201).json(movie);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().populate(
      "uploadedBy",
      "name email"
    );

    res.json(movies);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(updatedMovie);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    await movie.deleteOne();

    res.json({ message: "Movie deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  createMovie,
  getMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
};