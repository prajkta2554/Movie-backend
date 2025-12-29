import Movie from "../models/movieModel.js";
import path from "path";
import fs from "fs";

//  GET ALL MOVIES 
export const getMoviesController = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  ADD MOVIE 
export const addMovieController = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Poster required" });
    }

    const movie = new Movie({
      name: req.body.name,
      poster: `/uploads/${req.file.filename}`,
    });

    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE MOVIE
export const updateMovieController = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    movie.name = req.body.name || movie.name;

    if (req.file) {
      // delete old poster
      if (movie.poster) {
        const oldPath = path.join("uploads", path.basename(movie.poster));
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      movie.poster = `/uploads/${req.file.filename}`;
    }

    await movie.save();
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE MOVIE 
export const deleteMovieController = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    if (movie.poster) {
      const filePath = path.join("uploads", path.basename(movie.poster));
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await movie.deleteOne();
    res.json({ message: "Movie deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
