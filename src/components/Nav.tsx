import { useState } from "react";
import { Link } from "react-router-dom";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white p-4 fixed top-0 left-0 z-50 shadow-md">
      <div className="max-container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2" onClick={scrollToTop}>
          <img
            src="/MT_Logo.png" // logo on nav bar
            alt="Macon Tech Logo"
            className="h-8 w-8 relative top-[1px]"
          />
          <span className="text-2xl font-bold text-black">Macon Tech</span>
        </Link>

        <ul className="hidden md:flex gap-8 text-lg font-montserrat">
          <li>
            <Link
              to="/"
              className="text-[rgb(248,114,70)] hover:opacity-80 transition"
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className="text-[rgb(248,114,70)] hover:opacity-80 transition"
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="text-[rgb(248,114,70)] hover:opacity-80 transition"
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
            >
              Contact Us
            </Link>
          </li>
        </ul>

        {/* hamburger menu for mobile version */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white shadow-md mt-2 p-4 flex flex-col gap-4 text-lg font-montserrat">
          <Link
            to="/"
            className="text-[rgb(248,114,70)]"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "auto" });
            }}
          >
            Home
          </Link>
          <Link
            to="/services"
            className="text-[rgb(248,114,70)]"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "auto" });
            }}
          >
            Services
          </Link>
          <Link
            to="/contact"
            className="text-[rgb(248,114,70)]"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "auto" });
            }}
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Nav;
