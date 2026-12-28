import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { Play, Heart, ArrowLeft, Calendar } from "lucide-react";

import TrendingRow from "../components/TrendingRow";
import { getFilmById, getFilms } from "../services/filmApi";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [relatedMovies, setRelatedMovies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch movie detail
  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");
        setMovie(null);

        // Get movie by ID
        const response = await getFilmById(id, controller.signal);

        const film = response.data || response.film || response;

        if (!film?._id) {
          throw new Error("Movie not found.");
        }

        setMovie(film);

        // Get similar movies
        const relatedResponse = await getFilms(
          {
            page: 1,
            limit: 7,
            type: film.type || "",
          },
          controller.signal,
        );

        const films = Array.isArray(relatedResponse)
          ? relatedResponse
          : relatedResponse.data || relatedResponse.films || [];

        setRelatedMovies(films.filter((item) => item._id !== film._id));
      } catch (err) {
        if (err.code === "ERR_CANCELED" || err.name === "CanceledError") {
          return;
        }

        console.error("FETCH MOVIE ERROR:", err);

        setError(
          err.response?.data?.message || err.message || "Failed to load movie.",
        );

        setMovie(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMovie();

    return () => controller.abort();
  }, [id]);

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-gray-400">
        Loading movie...
      </div>
    );
  }

  // Error
  if (error || !movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-950 text-white">
        <p className="text-red-400">{error || "Movie not found."}</p>

        <button
          onClick={() => navigate(-1)}
          className="rounded-lg bg-violet-600 px-5 py-2"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Cloudinary image/video
  const poster =
    typeof movie.poster === "string" ? movie.poster : movie.poster?.url;

  const preview =
    typeof movie.preview === "string" ? movie.preview : movie.preview?.url;

  const genres = movie.genres || [];
  const cast = movie.cast || [];

  return (
    <main className="m-5 min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Header */}
        <section className="m-5 grid gap-10 lg:grid-cols-[320px_1fr]">
          {/* Poster */}
          <div>
            <img
              src={poster}
              alt={movie.title}
              className="aspect-[2/3] w-full rounded object-cover shadow-2xl"
            />
          </div>

          {/* Information */}
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl font-bold">{movie.title}</h1>

            <div className="mt-5 flex flex-wrap gap-5 text-sm text-zinc-400">
              <span className="flex items-center gap-1">
                <Calendar size={16} />
                {movie.year}
              </span>

              <span>{movie.country}</span>

              {movie.episodes && <span>Episodes: {movie.episodes}</span>}

              {movie.status && <span>{movie.status}</span>}
            </div>

            {/* Genres */}
            <div className="mt-6 flex flex-wrap gap-2">
              {genres.map((genre, index) => (
                <span
                  key={index}
                  className="rounded-full bg-zinc-800 px-4 py-2 text-sm"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="mt-8 max-w-3xl leading-8 text-zinc-300">
              {movie.description}
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() =>
                  document
                    .getElementById("trailer")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-700"
              >
                <Play size={18} />
                Watch Now
              </button>

              <button className="flex items-center gap-2 rounded-xl border border-zinc-700 px-6 py-3 transition hover:bg-zinc-900">
                <Heart size={18} />
                Favorite
              </button>
            </div>
          </div>
        </section>

        {/*Trailer */}
        {preview && (
          <section id="trailer" className="mt-20">
            <h2 className="mb-6 text-3xl font-bold">Trailer</h2>

            <video
              controls
              preload="none"
              poster={poster}
              className="aspect-video w-full rounded-2xl bg-black"
            >
              <source src={preview} type="video/mp4" />
            </video>
          </section>
        )}

        {/* Cast */}
        {cast.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-8 text-3xl font-bold">Cast</h2>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-6">
              {cast.map((actor, index) => {
                const actorImage =
                  typeof actor.image === "string"
                    ? actor.image
                    : actor.image?.url;

                return (
                  <div
                    key={actor._id || actor.name || index}
                    className="group cursor-pointer"
                  >
                    <img
                      src={actorImage}
                      alt={actor.name}
                      loading="lazy"
                      className="aspect-square w-full rounded-xl object-cover transition duration-300 group-hover:scale-105"
                    />

                    <h3 className="mt-3 font-semibold">{actor.name}</h3>

                    <p className="text-sm text-zinc-400">
                      {actor.character || ""}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Similar */}
        {relatedMovies.length > 0 && (
          <section className="mt-20">
            <TrendingRow title="More Like This" movies={relatedMovies} />
          </section>
        )}
      </div>
    </main>
  );
}
