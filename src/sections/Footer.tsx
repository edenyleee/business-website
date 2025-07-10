import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#f87246] text-white py-10 px-4">
      <div className="max-container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">Macon Tech</h2>
          <p className="text-sm">
            Empowering digital transformation through modern ERP and business solutions.
          </p>
        </div>

        <div>
          <ul className="space-y-1">
            <li>
              <Link to="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:underline">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 text-sm text-center text-white/80">
        &copy; {new Date().getFullYear()} Macon Tech. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
