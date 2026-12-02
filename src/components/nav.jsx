import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Div 1: Logo + FOKOREMOVALS Text */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shadow-sm">
                <img src="newlogo.png" alt="" />
              </div>
              <span className="text-xl sm:text-2xl font-extrabold tracking-wide text-white">
                FOKO<span className="text-amber-400">REMOVALS</span>
              </span>
            </Link>
          </div>

          {/* Div 2: Navigation Links (Home, Contact, Services) */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-200 hover:text-amber-400 font-medium transition"
            >
              Home
            </Link>
            <Link
              to="/contact"
              className="text-gray-200 hover:text-amber-400 font-medium transition"
            >
              Contact
            </Link>
            <Link
              to="/services"
              className="text-gray-200 hover:text-amber-400 font-medium transition"
            >
              Services
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-200 hover:text-amber-400 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 pt-2 pb-4 space-y-2">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
          >
            Home
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
          >
            Contact
          </Link>
          <Link
            to="/services"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
          >
            Services
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Nav;
