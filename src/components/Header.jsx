import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };
  const location = useLocation();
  return (
    <header className="p-4 bg-secondary/40 rounded-xl">
      <div className="container mx-auto flex justify-between items-center flex-wrap">
        <Link to="/" onClick={closeMenu}>
          <img src="logo.png" alt="logo" className="sm:w-30 w-18 h-auto" />
        </Link>
        <button className="md:hidden" onClick={toggleMenu}>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
        <nav className="w-full m-auto md:w-auto text-secondary">
          <ul
            className={`flex flex-col md:flex-row space-y-2 gap-3.5 md:space-y-0 md:space-x-4  sm:mt-0 mt-8 ${
              isOpen ? "block" : "hidden md:flex"
            }`}
          >
            <li>
              <Link
                to="/"
                className={`transition-colors duration-300 hover:text-primary hover:border-b-2 border-primary hover:pb-1 ${
                  location.pathname === "/" ? "text-primary" : ""
                }`}
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`transition-colors duration-300 hover:text-primary hover:border-b-2 border-primary hover:pb-1 ${
                  location.pathname === "/about" ? "text-primary" : ""
                }`}
                onClick={closeMenu}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/destinations"
                className={`transition-colors duration-300 hover:text-primary hover:border-b-2 border-primary hover:pb-1 ${
                  location.pathname === "/destinations" ? "text-primary" : ""
                }`}
                onClick={closeMenu}
              >
                Destinations
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className={`transition-colors duration-300 hover:text-primary hover:border-b-2 border-primary hover:pb-1 ${
                  location.pathname === "/services" ? "text-primary" : ""
                }`}
                onClick={closeMenu}
              >
                Our Services
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={`transition-colors duration-300 hover:text-primary hover:border-b-2 border-primary hover:pb-1 ${
                  location.pathname === "/contact" ? "text-primary" : ""
                }`}
                onClick={closeMenu}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
