import { FaFacebookF, FaGithub, FaInstagram, FaYoutube } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0f0f0f]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              K<span className="text-violet-500">Film</span>
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-400">
              Discover trending movies, TV series, and exclusive content. Watch
              trailers, explore details, and stay updated with the latest
              releases.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Navigation
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="/" className="transition hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="/movie" className="transition hover:text-white">
                  Movies
                </a>
              </li>

              <li>
                <a href="/drama" className="transition hover:text-white">
                  TV Series
                </a>
              </li>

              <li>
                <a href="/show" className="transition hover:text-white">
                  TV Shows
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Support</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="transition hover:text-white">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-white">
                  Contact
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-white">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-white">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Follow Us</h3>

            <div className="flex gap-3">
              <a
                href="#"
                className="rounded-lg bg-white/10 p-3 text-white transition hover:bg-violet-600"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="rounded-lg bg-white/10 p-3 text-white transition hover:bg-violet-600"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="rounded-lg bg-white/10 p-3 text-white transition hover:bg-violet-600"
              >
                <FaYoutube />
              </a>

              <a
                href="#"
                className="rounded-lg bg-white/10 p-3 text-white transition hover:bg-violet-600"
              >
                <FiMail />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          © {year} KFilm. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
