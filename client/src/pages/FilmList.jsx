import { useEffect, useState } from "react";
import axios from "axios";

import PortraitCard from "../components/PortraitCard";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 15;
const API_URL = import.meta.env.VITE_API_URL;

export default function FilmList({ type = "all", title = "Films" }) {
  const [films, setFilms] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchFilms = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(`${API_URL}/films`, {
          params: {
            page,
            limit: PAGE_SIZE,
            ...(type !== "all" && { type }),
          },
          signal: controller.signal,
        });

        const result = response.data;

        const filmData = Array.isArray(result)
          ? result
          : result.data || result.films || [];

        setFilms(filmData);

        setTotalPages(
          result.pagination?.totalPages ||
            Math.max(
              1,
              Math.ceil(
                (result.pagination?.totalItems || filmData.length) / PAGE_SIZE,
              ),
            ),
        );
      } catch (err) {
        if (err.name === "CanceledError") return;

        console.error("FETCH FILMS ERROR:", err);

        setError(err.response?.data?.message || "Failed to load films.");

        setFilms([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFilms();

    return () => controller.abort();
  }, [page, type]);

  useEffect(() => {
    setPage(1);
  }, [type]);

  return (
    <section className="py-10">
      <div className="px-8">
        <h2 className="mb-6 text-2xl font-bold text-white">{title}</h2>

        {loading && (
          <p className="py-10 text-center text-gray-400">
            Loading {title.toLowerCase()}...
          </p>
        )}

        {error && !loading && (
          <p className="py-10 text-center text-red-400">{error}</p>
        )}

        {!loading && !error && films.length === 0 && (
          <p className="py-10 text-center text-gray-400">
            No {title.toLowerCase()} found.
          </p>
        )}

        {!loading && !error && films.length > 0 && (
          <>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-6">
              {films.map((film) => (
                <PortraitCard key={film._id || film.id} movie={film} />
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
      </div>
    </section>
  );
}
