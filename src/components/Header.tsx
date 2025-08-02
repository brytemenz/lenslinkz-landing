import React, { useState, useEffect } from 'react';
import { Eye, Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-lg' 
        : 'bg-black/20 backdrop-blur-md border-b border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 lg:py-6">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-xl shadow-lg">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <span className={`text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}>
              Lenslinkz
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('features')}
              className={`transition-all duration-300 font-medium hover:scale-105 relative group ${
                isScrolled 
                  ? 'text-gray-700 hover:text-teal-600' 
                  : 'text-white/90 hover:text-white'
              }`}
            >
              Features
              <div className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                isScrolled ? 'bg-gradient-to-r from-teal-500 to-blue-600' : 'bg-white'
              }`}></div>
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className={`transition-all duration-300 font-medium hover:scale-105 relative group ${
                isScrolled 
                  ? 'text-gray-700 hover:text-teal-600' 
                  : 'text-white/90 hover:text-white'
              }`}
            >
              How it Works
              <div className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                isScrolled ? 'bg-gradient-to-r from-teal-500 to-blue-600' : 'bg-white'
              }`}></div>
            </button>
            <button 
              onClick={() => scrollToSection('waitlist')}
              className="group relative bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-3 rounded-full hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-medium flex items-center"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              <span className="relative z-10">Join Waitlist</span>
              <ArrowRight className="relative z-10 ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-200 ${
              isScrolled 
                ? 'bg-gray-100 hover:bg-gray-200' 
                : 'bg-white/10 hover:bg-white/20 backdrop-blur-sm'
            }`}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className={`py-4 space-y-4 border-t rounded-b-lg ${
            isScrolled 
              ? 'border-gray-200 bg-white/95 backdrop-blur-sm' 
              : 'border-white/20 bg-black/20 backdrop-blur-md'
          }`}>
            <button 
              onClick={() => scrollToSection('features')}
              className={`block w-full text-left transition-colors duration-200 font-medium py-3 px-4 rounded-lg ${
                isScrolled 
                  ? 'text-gray-700 hover:text-teal-600 hover:bg-gray-50' 
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className={`block w-full text-left transition-colors duration-200 font-medium py-3 px-4 rounded-lg ${
                isScrolled 
                  ? 'text-gray-700 hover:text-teal-600 hover:bg-gray-50' 
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              How it Works
            </button>
            <button 
              onClick={() => scrollToSection('waitlist')}
              className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-3 rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-medium flex items-center justify-center mx-4"
            >
              <span>Join Waitlist</span>
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}