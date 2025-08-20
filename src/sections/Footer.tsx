import { Link } from "react-router-dom";

const Footer = () => {
  const scrollToTopInstant = () => {
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <footer className="bg-[#f1592a] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
        {/* replace company text */}
        <div className="md:w-1/3 text-left">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Macon Tech</h2>
          <p className="text-sm md:text-base leading-relaxed md:whitespace-nowrap">
            Empowering digital transformation through modern ERP and business solutions
          </p>
        </div>

        {/* Quick Links */}
        <nav className="md:w-1/3 text-left">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="flex flex-col space-y-2 md:space-y-3">
            <li>
              <Link
                to="/"
                onClick={scrollToTopInstant}
                className="hover:underline transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                onClick={scrollToTopInstant}
                className="hover:underline transition-colors duration-200"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={scrollToTopInstant}
                className="hover:underline transition-colors duration-200"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* copyright at bottom */}
      <div className="mt-10 border-t border-white/30 pt-6 text-center text-xs md:text-sm text-white/80">
        &copy; {new Date().getFullYear()} Macon Tech. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
