import { Link } from "react-router-dom";

const Nav = () => (
  <nav className="w-full bg-white shadow-md p-4 fixed top-0 left-0 z-50">
    <div className="max-container flex justify-between items-center">
      <Link to="/" style={{ color: "rgb(248, 114, 70)" }} className="text-2xl font-bold">
        Macon Tech
      </Link>
      <ul className="flex gap-8 text-lg font-montserrat">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/services">Services</Link>
        </li>
        <li>
          <Link to="/contact">Contact Us</Link>
        </li>
      </ul>
    </div>
  </nav>
);

export default Nav;
