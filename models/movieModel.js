import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  name: { type: String, required: true },
  poster: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model("Movie", movieSchema);
