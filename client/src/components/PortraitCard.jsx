import { useNavigate } from "react-router-dom";

export default function PortraitCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/detail/${movie._id}`)}
      className="group relative w-[180px] flex-shrink-0 cursor-pointer overflow-hidden rounded"
    >
      {/* Poster */}
      <div className="aspect-[5/7] overflow-hidden">
        <img
          src={movie.poster.url}
          alt={movie.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
        />
      </div>

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition group-hover:opacity-100" />

      {/* Tag */}
      {movie.tag && (
        <span className="absolute left-3 top-3 rounded bg-violet-600 px-2 py-1 text-xs font-bold text-white">
          {movie.tag}
        </span>
      )}

      {/* Info */}
      <div className="absolute bottom-3 left-3 right-3 opacity-0 transition duration-300 group-hover:opacity-100">
        <h3 className="line-clamp-2 text-sm font-semibold text-white">
          {movie.title}
        </h3>

        <p className="mt-1 text-xs text-gray-300">
          {movie.year} • {movie.country}
        </p>
      </div>
    </div>
  );
}
