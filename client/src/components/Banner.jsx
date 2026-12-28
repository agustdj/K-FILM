import { useEffect, useState } from "react";
import { FaPlay, FaInfoCircle } from "react-icons/fa";

import banner1 from "/banner/vampire-banner.jpg";
import banner2 from "/banner/yab-banner.jpg";
import banner3 from "/banner/31km-banner.jpg";

const banners = [banner1, banner2, banner3];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000); // đổi sau mỗi 5 giây

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[560px] w-full overflow-hidden">
      <div className="absolute inset-0">
        {banners.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Banner ${index}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
              current === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      {/* Bottom Shadow */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent" />

      {/* Content */}
      <div className="relative flex h-full items-center px-10 lg:px-16">
        <div className="max-w-xl">
          <span className="rounded-full bg-violet-600 px-4 py-1 text-sm font-medium text-white">
            Featured Movie
          </span>

          <h1 className="mt-6 text-5xl font-extrabold text-white lg:text-6xl">
            Vampire Prosecutor
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            A vampire prosecutor uses his extraordinary powers to solve
            impossible murder cases.
          </p>

          <div className="mt-10 flex gap-4">
            <button className="flex items-center gap-2 rounded-lg bg-violet-600 px-7 py-3 font-semibold text-white transition hover:bg-violet-500">
              <FaPlay />
              Watch Now
            </button>

            <button className="flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20">
              <FaInfoCircle />
              Details
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
