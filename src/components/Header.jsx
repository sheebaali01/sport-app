import React, { useState,useEffect } from "react";
import logo from "../assets/images/logo-white.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // threshold
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className={`fixed w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-black shadow-lg" : "bg-transparent"
      }`}>
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          <a href="#">
            <img src={logo} alt=""/>
          </a>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="text-white hover:text-blue-600 transition">
            Home
          </a>
          <a href="#" className="text-white hover:text-blue-600 transition">
            About
          </a>
          <a href="#" className="text-white hover:text-blue-600 transition">
            Services
          </a>
          <a href="#" className="text-white hover:text-blue-600 transition">
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white-700 focus:outline-none"
          onClick={toggleMenu}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-md">
          <a
            href="#"
            className="block px-4 py-2 text-white-700 hover:bg-blue-50"
          >
            Home
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-white-700 hover:bg-blue-50"
          >
            About
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-white-700 hover:bg-blue-50"
          >
            Services
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-white-700 hover:bg-blue-50"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
