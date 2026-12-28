import { HiFire } from "react-icons/hi2";

export default function LandscapeCard({ movie }) {
  return (
    <div
      onClick={() => navigate(`/detail/${movie._id}`)}
      className="group relative w-[280px] flex-shrink-0 cursor-pointer overflow-hidden"
    >
      <img
        src={movie.banner.url}
        alt={movie.title}
        loading="lazy"
        decoding="async"
        className="h-[160px] w-full object-cover transition duration-300 group-hover:scale-105"
      />

      {movie.isTrending && (
        <div
          className={`absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold text-white shadow-lg ${
            movie.isTrendding ? "" : "bg-purple-600"
          }`}
        >
          <HiFire size={14} />
          {movie.isTrending ? "HOT" : ""}
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

      {movie.tag && (
        <span className="absolute left-3 top-3 rounded bg-violet-600 px-2 py-1 text-xs font-semibold text-white">
          {movie.tag}
        </span>
      )}

      <div className="absolute bottom-3 left-3">
        <h3 className="text-sm font-semibold text-white">{movie.title}</h3>
      </div>
    </div>
  );
}
