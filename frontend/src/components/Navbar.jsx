import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-primary-600">
            MCP Showcase
          </Link>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-primary-600 focus:outline-none"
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

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
            >
              Home
            </Link>
            <Link
              to="/projects"
              className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/projects') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
            >
              Projects
            </Link>
            <Link
              to="/blog"
              className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/blog') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
            >
              Blog
            </Link>
            <Link
              to="/about"
              className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/about') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
            >
              About
            </Link>
            <Link
              to="/admin"
              className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/admin') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
            >
              Admin
            </Link>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                to="/"
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/projects"
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/projects') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
                onClick={() => setIsOpen(false)}
              >
                Projects
              </Link>
              <Link
                to="/blog"
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/blog') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>
              <Link
                to="/about"
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/about') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                to="/admin"
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/admin') ? 'text-primary-600 bg-primary-100' : 'text-gray-700 hover:text-primary-600'}`}
                onClick={() => setIsOpen(false)}
              >
                Admin
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;