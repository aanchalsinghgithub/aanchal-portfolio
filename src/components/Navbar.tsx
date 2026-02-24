import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-300
        ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-md border-b border-gray-200 py-3"
            : "bg-white/80 backdrop-blur-md border-b border-gray-200 py-5"
        }
      `}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
        <h1 className="font-bold text-lg text-gray-900">Aanchal Singh</h1>

        <div className="space-x-8 text-gray-600 hidden md:block">
          <div className="hidden md:flex gap-8 text-gray-600 font-medium">
            <a href="#about" className="relative group">
              <span className="group-hover:text-green-600 transition-colors duration-300">
                About
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a href="#experience" className="relative group">
              <span className="group-hover:text-green-600 transition-colors duration-300">
                Experience
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a href="#projects" className="relative group">
              <span className="group-hover:text-green-600 transition-colors duration-300">
                Projects
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a href="#contact" className="relative group">
              <span className="group-hover:text-green-600 transition-colors duration-300">
                Contact
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
