import { useEffect, useRef, useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import LandscapeCard from "../components/LandscapeCard";
import { getTrendingFilms } from "../services/filmApi";
import { useLoading } from "./common/LoadingContext";

export default function TrendingRow() {
  const rowRef = useRef(null);

  const [movies, setMovies] = useState([]);
  const { loading, setLoading } = useLoading();
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTrendingFilms = async () => {
      try {
        setLoading(true);

        const data = await getTrendingFilms();

        setMovies(data.films || data.data || []);
      } catch (error) {
        console.error("Fetch trending films error:", error);
        setError("Failed to load trending films");
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingFilms();
  }, []);

  const scroll = (direction) => {
    if (!rowRef.current) return;

    const firstCard = rowRef.current.querySelector(".landscape-card");
    if (!firstCard) return;

    const gap = 16;
    const scrollAmount = firstCard.offsetWidth + gap;

    rowRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // if (loading) {
  //   return (
  //     <section className="py-10">
  //       <h2 className="mb-5 text-2xl font-bold text-white">Trending Now</h2>
  //       <div className="flex justify-center items-center py-6">
  //         <div className="w-8 h-8 border-4 border-gray-700 border-t-purple-500 rounded-full animate-spin" />
  //       </div>
  //     </section>
  //   );
  // }

  if (error) {
    return (
      <section className="py-10">
        <h2 className="mb-5 text-2xl font-bold text-white">Trending Now</h2>
        <p className="text-red-400">{error}</p>
      </section>
    );
  }

  if (!movies.length) return null;

  return (
    <section className="py-10">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Trending Now</h2>
      </div>

      <div className="group relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition hover:bg-black group-hover:flex"
        >
          <HiChevronLeft size={22} />
        </button>

        <div
          ref={rowRef}
          className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth"
        >
          {movies.map((movie) => (
            <div key={movie._id} className="landscape-card flex-shrink-0">
              <LandscapeCard movie={movie} />
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition hover:bg-black group-hover:flex"
        >
          <HiChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}
