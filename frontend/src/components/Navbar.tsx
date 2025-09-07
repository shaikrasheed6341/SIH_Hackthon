import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
            <img 
              src="/image.png" 
              alt="Aadhaar Logo" 
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
            />
            <span className="text-lg sm:text-xl font-bold text-gray-900">AADHAR</span>
          </Link>

          {/* Navigation Links - Hidden on mobile, shown on desktop */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                isActive('/') 
                  ? 'text-blue-600 relative' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Home
              {isActive('/') && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-5 h-0.5 bg-blue-600 rounded-full"></div>
              )}
            </Link>
            
            <Link
              to="/dbt"
              className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                isActive('/dbt') 
                  ? 'text-blue-600 relative' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              DBT
            </Link>
            
            <Link
              to="/scholarships"
              className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                isActive('/scholarships') 
                  ? 'text-blue-600 relative' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Scholarship Schemes
            </Link>
            
            <Link
              to="/aadhaar-seeding"
              className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                isActive('/aadhaar-seeding') 
                  ? 'text-blue-600 relative' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Aadhaar Seeding
            </Link>
            
            <Link
              to="/how-it-works"
              className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                isActive('/how-it-works') 
                  ? 'text-blue-600 relative' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              How it Works
            </Link>
            
            <Link
              to="/contact"
              className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                isActive('/contact') 
                  ? 'text-blue-600 relative' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
