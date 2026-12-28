import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { searchFilms } from "./../services/filmApi";
import PortraitCard from "./../components/PortraitCard";
import { useLoading } from "./../components/common/LoadingContext";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";

  const [films, setFilms] = useState([]);

  const { setLoading } = useLoading();

  useEffect(() => {
    if (!keyword.trim()) {
      setFilms([]);
      return;
    }

    const controller = new AbortController();

    const fetchFilms = async () => {
      setLoading(true);

      try {
        const result = await searchFilms(keyword, 1, controller.signal);

        const data = Array.isArray(result)
          ? result
          : Array.isArray(result.data)
            ? result.data
            : Array.isArray(result.films)
              ? result.films
              : [];

        setFilms(data);
      } catch (error) {
        if (error.name !== "CanceledError") {
          console.error("Search films error:", error);
          setFilms([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFilms();

    return () => controller.abort();
  }, [keyword, setLoading]);

  return (
    <div className="min-h-screen bg-black px-6 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-2 text-2xl font-bold text-white">Search Films</h2>

        <p className="mb-8 text-sm text-gray-400">
          Results for:{" "}
          <span className="text-violet-500 font-medium">"{keyword}"</span>
        </p>

        {films.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {films.map((movie) => (
              <PortraitCard key={movie._id || movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <p className="mb-3 text-5xl">🎬</p>
            <h3 className="text-lg font-semibold text-white">No films found</h3>
            <p className="mt-2 text-sm text-gray-400">
              Try searching with another title.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
