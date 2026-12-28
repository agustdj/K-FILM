
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiMagnifyingGlass, HiXMark } from "react-icons/hi2";
import { FaUser } from "react-icons/fa";

const menu = [
  { title: "Home", path: "/" },
  { title: "TV Series", path: "/drama" },
  { title: "Movies", path: "/movie" },
  { title: "TV Shows", path: "/show" },
  { title: "My Favourite", path: "/favorite" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showSearch, setShowSearch] = useState(false);
  const [keyword, setKeyword] = useState("");

  const isActive = (path) => {
    const target = new URL(path, window.location.origin);

    if (target.pathname !== location.pathname) return false;

    const targetParams = target.searchParams;
    const currentParams = new URLSearchParams(location.search);

    if (targetParams.toString() === "") {
      return currentParams.toString() === "";
    }

    return [...targetParams.entries()].every(
      ([key, value]) => currentParams.get(key) === value
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const search = keyword.trim();
    if (!search) return;

    navigate(`/search?keyword=${encodeURIComponent(search)}`);

    setKeyword("");
    setShowSearch(false);
  };

  return (
    <header className="sticky top-0 left-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide text-white">
          🎬 K<span className="text-violet-600">Film</span>
        </Link>

        {/* Menu */}
        <nav className="hidden lg:flex items-center gap-10">
          {menu.map((item) => (
            <Link
              key={item.title}
              to={item.path}
              className={`text-sm font-medium transition ${
                isActive(item.path)
                  ? "text-violet-600"
                  : "text-gray-300 hover:text-violet-600"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-5">

          {/* Search */}
          {showSearch && (
            <form onSubmit={handleSearch} className="animate-in fade-in duration-200">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search films..."
                autoFocus
                className="w-44 md:w-60 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-600"
              />
            </form>
          )}

          <button
            type="button"
            onClick={() => {
              if (showSearch && keyword.trim()) {
                navigate(`/search?keyword=${encodeURIComponent(keyword.trim())}`);
                setKeyword("");
                setShowSearch(false);
              } else {
                setShowSearch(!showSearch);
              }
            }}
            className="text-gray-300 hover:text-violet-600 transition"
          >
            {showSearch ? (
              <HiXMark size={22} />
            ) : (
              <HiMagnifyingGlass size={20} />
            )}
          </button>

          {/* User */}
          <button className="text-gray-300 hover:text-violet-600 transition">
            <FaUser size={15} />
          </button>

        </div>
      </div>
    </header>
  );
}
