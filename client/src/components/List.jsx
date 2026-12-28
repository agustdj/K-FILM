import { useEffect, useState } from "react";
import axios from "axios";
import { useLoading } from "./common/LoadingContext";
import PortraitCard from "./PortraitCard";
import Pagination from "./Pagination";

const PAGE_SIZE = 15;

const API_URL = import.meta.env.VITE_API_URL;

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const { loading, setLoading } = useLoading();
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(`${API_URL}/films`, {
          params: {
            page,
            limit: PAGE_SIZE,
            type: "",
          },
        });

        console.log("MOVIES RESPONSE:", response.data);

        const result = response.data;

        const movieData = Array.isArray(result)
          ? result
          : result.data || result.films || [];

        setMovies(movieData);

        setTotalPages(
          result.pagination?.totalPages ||
            Math.max(
              1,
              Math.ceil(
                (result.pagination?.totalItems || movieData.length) / PAGE_SIZE,
              ),
            ),
        );
      } catch (err) {
        console.error("FETCH MOVIES ERROR:", err);

        setError(err.response?.data?.message || "Failed to load movies.");

        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [page]);

  return (
    <section className="py-10">
      <h2 className="mb-6 text-2xl font-bold text-white">Latest Movies</h2>

      {loading && (
        <div className="flex justify-center items-center py-6">
          <div className="w-8 h-8 border-4 border-gray-700 border-t-purple-500 rounded-full animate-spin" />
        </div>
      )}

      {error && !loading && (
        <p className="py-10 text-center text-red-400">{error}</p>
      )}

      {!loading && error && movies.length === 0 && (
        <p className="py-10 text-center text-gray-400">No movies found.</p>
      )}

      {!loading && !error && movies.length > 0 && (
        <>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-6">
            {movies.map((movie) => (
              <PortraitCard key={movie._id || movie.id} movie={movie} />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </section>
  );
}
