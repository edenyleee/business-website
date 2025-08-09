import { Link } from "react-router-dom";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const Nav = () => (
  <nav className="w-full bg-white p-4 fixed top-0 left-0 z-50 shadow-md">
    <div className="max-container flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2" onClick={scrollToTop}>
        <img
          src="/MT_Logo.png"
          alt="Macon Tech Logo"
          className="h-8 w-8 relative top-[2px]"
        />
        <span className="text-2xl font-bold text-black">Macon Tech</span>
      </Link>
      <ul className="flex gap-8 text-lg font-montserrat">
        <li>
          <Link
            to="/"
            className="text-[rgb(248,114,70)]"
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/services"
            className="text-[rgb(248,114,70)]"
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
          >
            Services
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className="text-[rgb(248,114,70)]"
              onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
          >
            Contact Us
          </Link>
        </li>
      </ul>
    </div>
  </nav>
);

export default Nav;
