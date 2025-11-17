import mongoose from "mongoose";

const GallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  images: [{ type: String, required: true }], // Array of base64 strings
  coverImage: { type: String, required: true }, // Base64 string for cover image
});

const Gallery = mongoose.models.Gallery || mongoose.model("Gallery", GallerySchema);

export default Gallery;
