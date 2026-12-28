import { Link } from "react-router-dom";
import { HiHeart, HiHome, HiFilm } from "react-icons/hi2";

export default function Favorite() {
  const favorites = [];

  if (favorites.length === 0) {
    return (
      <section className="relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden text-center">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#11101b] via-[#0b0b12] to-[#171027]" />

        {/* Illustration */}
        <div className="relative z-10 mb-8">
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-purple-600/10">
            <HiFilm className="text-[100px] text-purple-500" />
            <HiHeart className="absolute bottom-2 right-0 rounded-full bg-purple-600 p-3 text-5xl text-white shadow-lg shadow-purple-500/30" />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-lg">
          <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            No Favorites Yet
          </h1>

          <p className="mb-8 text-base leading-7 text-gray-400 md:text-lg">
            Start adding movies and shows to your favorites by clicking the
            heart icon <HiHeart className="inline text-xl text-purple-500" />
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-purple-500 px-8 py-4 font-semibold text-white shadow-lg shadow-purple-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-purple-500/40"
          >
            <HiHome className="text-xl" />
            Browse Films
          </Link>
        </div>

        {/* Bottom decoration */}
        <div className="pointer-events-none absolute -bottom-32 left-0 h-64 w-full rounded-[50%] bg-purple-700/10 blur-3xl" />
      </section>
    );
  }

  return (
    <section className="py-10">
      <h1 className="mb-8 text-3xl font-bold text-white">My Favorites</h1>
    </section>
  );
}
