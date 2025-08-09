import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#f87246] text-white py-12 px-6">
      <div className="max-container mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-0">
        {/* Brand Info */}
        <div className="md:w-1/3">
          <h2 className="text-3xl font-bold mb-2">Macon Tech</h2>
          <p className="text-sm md:text-base leading-relaxed">
            Empowering digital transformation through modern ERP and business solutions.
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="md:w-1/3">
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="flex flex-col space-y-3">
            <li>
              <Link
                to="/"
                className="hover:underline transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:underline transition-colors duration-200"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:underline transition-colors duration-200"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mt-10 border-t border-white/30 pt-6 text-center text-sm text-white/80">
        &copy; {new Date().getFullYear()} Macon Tech. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
