import mongoose from "mongoose";
import Film from "../models/filmModel.js";
import { getPagination, getPaginationResult } from "../utils/pagination.js";
import { buildSearchQuery } from "../utils/search.js";

// GET ALL FILMS
export const getFilms = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);

    const { search, type, country, year, genre, trending } = req.query;

    const filter = {};

    // Search
    if (search?.trim()) {
      Object.assign(
        filter,
        buildSearchQuery(search.trim(), [
          "title",
          // "description",
          "country",
          "genres",
          "cast",
        ]),
      );
    }

    // Filter type
    if (type) {
      const allowedTypes = ["movie", "drama", "show"];

      if (!allowedTypes.includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid film type",
        });
      }

      filter.type = type;
    }

    // Filter country
    if (country?.trim()) {
      filter.country = new RegExp(escapeRegex(country.trim()), "i");
    }

    // Filter year
    if (year) {
      const yearNumber = Number(year);

      if (!Number.isInteger(yearNumber) || yearNumber < 1900) {
        return res.status(400).json({
          success: false,
          message: "Invalid year",
        });
      }

      filter.year = yearNumber;
    }

    // Filter genre
    if (genre?.trim()) {
      filter.genres = {
        $regex: escapeRegex(genre.trim()),
        $options: "i",
      };
    }

    // Filter trending
    if (trending !== undefined) {
      if (!["true", "false"].includes(trending)) {
        return res.status(400).json({
          success: false,
          message: "Invalid trending value",
        });
      }

      filter.isTrending = trending === "true";
    }

    const [films, total] = await Promise.all([
      Film.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Film.countDocuments(filter),
    ]);

    const result = getPaginationResult({
      data: films,
      total,
      page,
      limit,
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("GET FILMS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get films",
    });
  }
};

// GET FILM BY ID
export const getFilmById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid film ID",
      });
    }

    const film = await Film.findById(id).lean();

    if (!film) {
      return res.status(404).json({
        success: false,
        message: "Film not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: film,
    });
  } catch (error) {
    console.error("GET FILM BY ID ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get film",
    });
  }
};

// GET FILM BY SLUG
export const getFilmBySlug = async (req, res) => {
  try {
    const film = await Film.findOne({
      slug: req.params.slug,
    }).lean();

    if (!film) {
      return res.status(404).json({
        success: false,
        message: "Film not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: film,
    });
  } catch (error) {
    console.error("GET FILM BY SLUG ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get film",
    });
  }
};

// GET TRENDING FILMS
export const getTrendingFilms = async (req, res) => {
  try {
    const { page, limit, skip } = getPagination(req.query);

    const filter = { isTrending: true };

    const [films, total] = await Promise.all([
      Film.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Film.countDocuments(filter),
    ]);

    const result = getPaginationResult({
      data: films,
      total,
      page,
      limit,
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("GET TRENDING FILMS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get trending films",
    });
  }
};

// Escape regex input
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};
