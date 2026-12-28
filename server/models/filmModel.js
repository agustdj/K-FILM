import mongoose from "mongoose";

const filmSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["movie", "drama", "show"],
      default: "drama",
    },

    isTrending: {
      type: Boolean,
      default: false,
    },

    description: {
      type: String,
      default: "",
    },

    year: Number,

    country: {
      type: String,
      default: "",
    },

    episodes: {
      type: Number,
      default: 1,
      min: 1,
    },

    genres: {
      type: [String],
      default: [],
    },

    cast: {
      type: [String],
      default: [],
    },

    poster: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },

    banner: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },

    preview: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
filmSchema.index({ type: 1, createdAt: -1 });
filmSchema.index({ isTrending: 1, createdAt: -1 });
filmSchema.index({ year: -1 });
filmSchema.index({ country: 1 });
filmSchema.index({ genres: 1 });

const Film = mongoose.model("Film", filmSchema);

export default Film;
