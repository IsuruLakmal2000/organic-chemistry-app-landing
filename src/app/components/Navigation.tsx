'use client';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/90 border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">🧪</span>
            </div>
            <span className="text-gray-800 font-bold text-xl">Organic Quest</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-gray-900 transition-colors">
              Features
            </a>
            <a href="#blog" className="text-gray-700 hover:text-gray-900 transition-colors">
              Blog
            </a>
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors">
              About
            </a>
            <button className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:from-green-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-md">
              Download
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-lg mt-2 border border-gray-200">
              <a href="#features" className="block text-gray-700 hover:text-gray-900 px-3 py-2">
                Features
              </a>
              <a href="#blog" className="block text-gray-700 hover:text-gray-900 px-3 py-2">
                Blog
              </a>
              <a href="#about" className="block text-gray-700 hover:text-gray-900 px-3 py-2">
                About
              </a>
              <button className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-2 rounded-full font-semibold mt-2">
                Download
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
