// src/components/Navbar.jsx
import React from "react";
import { FiSun, FiMoon } from "react-icons/fi";

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav className="sticky top-0 z-50 py-4 px-6 md:px-12 backdrop-blur-md bg-white/30 dark:bg-black/30">
      <div className="container mx-auto flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-neon-blue">
          TL.
        </a>
        <div className="flex items-center space-x-6">
          <ul className="hidden md:flex items-center space-x-6">
            <li>
              <a
                href="#about"
                className="hover:text-neon-pink transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-neon-pink transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-neon-pink transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
          <button onClick={toggleTheme} className="text-xl cursor-pointer">
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
