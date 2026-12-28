import express from "express";

import {
  getFilms,
  getFilmById,
  getFilmBySlug,
  getTrendingFilms,
} from "../controllers/filmController.js";

import { cacheMiddleware } from "../utils/cache.js";

const router = express.Router();

router.get("/", cacheMiddleware(300), getFilms);
router.get("/trending", cacheMiddleware(300), getTrendingFilms);
router.get("/:id", cacheMiddleware(600), getFilmById);
router.get("/:slug", cacheMiddleware(600), getFilmBySlug);

export default router;
