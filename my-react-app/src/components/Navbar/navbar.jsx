import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // icon library (lucide-react)

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-indigo-900 text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          Digital Guidance Platform
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          <li>
            <Link to="/" className="hover:text-indigo-300 transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/quiz" className="hover:text-indigo-300 transition">
              Aptitude Quiz
            </Link>
          </li>
          <li>
            <Link to="/careers" className="hover:text-indigo-300 transition">
              Career Paths
            </Link>
          </li>
          <li>
            <Link to="/colleges" className="hover:text-indigo-300 transition">
              Colleges
            </Link>
          </li>
          <li>
            <Link to="/timeline" className="hover:text-indigo-300 transition">
              Timeline
            </Link>
          </li>
          <li>
            <Link to="/profile" className="hover:text-indigo-300 transition">
              Profile
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="md:hidden bg-indigo-800 px-6 py-4 space-y-4">
          <li>
            <Link to="/" className="block hover:text-indigo-300" onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/quiz" className="block hover:text-indigo-300" onClick={() => setIsOpen(false)}>
              Aptitude Quiz
            </Link>
          </li>
          <li>
            <Link to="/careers" className="block hover:text-indigo-300" onClick={() => setIsOpen(false)}>
              Career Paths
            </Link>
          </li>
          <li>
            <Link to="/colleges" className="block hover:text-indigo-300" onClick={() => setIsOpen(false)}>
              Colleges
            </Link>
          </li>
          <li>
            <Link to="/timeline" className="block hover:text-indigo-300" onClick={() => setIsOpen(false)}>
              Timeline
            </Link>
          </li>
          <li>
            <Link to="/profile" className="block hover:text-indigo-300" onClick={() => setIsOpen(false)}>
              Profile
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
