import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Bl from "../assets/Bl.png";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img src={Bl} alt="Xender Lab" className="h-28 sm:h-16 md:h-20 lg:h-24 xl:h-28 w-auto" />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-700 transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-700 transition-colors">
              About
            </Link>
            <Link to="/how-it-works" className="text-gray-700 hover:text-blue-700 transition-colors">
              How It Works
            </Link>
            <Link to="/features" className="text-gray-700 hover:text-blue-700 transition-colors">
              Features
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-700 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex space-x-4">
            <a href="https://tally.so/r/wzkJk8" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-blue-700 border border-blue-700 rounded-md hover:bg-blue-50 transition-colors text-center">
              Join as Founder
            </a>
            <a href="https://tally.so/r/3lx7rv" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition-colors text-center">
              Join as Investor
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-700 hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 transition-colors"
              >
                About
              </Link>
              <Link
                to="/how-it-works"
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 transition-colors"
              >
                How It Works
              </Link>
              <Link
                to="/features"
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 transition-colors"
              >
                Features
              </Link>
              <Link
                to="/contact"
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-700 hover:bg-gray-50 transition-colors"
              >
                Contact
              </Link>
              
              {/* Mobile CTA Buttons */}
              <div className="pt-4 space-y-2">
                <a 
                  href="https://tally.so/r/wzkJk8" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block w-full px-3 py-2 text-center text-blue-700 border border-blue-700 rounded-md hover:bg-blue-50 transition-colors"
                  onClick={closeMenu}
                >
                  Join as Founder
                </a>
                <a 
                  href="https://tally.so/r/3lx7rv" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block w-full px-3 py-2 text-center bg-blue-700 text-white rounded-md hover:bg-blue-800 transition-colors"
                  onClick={closeMenu}
                >
                  Join as Investor
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;