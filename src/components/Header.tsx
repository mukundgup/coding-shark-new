import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
// import coding from '../../public/images/coding.png';
interface HeaderProps {
  onNavigate?: (view: 'home' | 'courses' | 'all-courses' | 'blog') => void;
}
const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate()
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const handleSmoothScroll = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
           <img src="/public/images/coding.png" alt="Coding Sharks" className="h-12 w-50" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-left ml-30 space-x-8">
            <button 
              onClick={() => onNavigate?.('home')}
              className="text-gray-700 hover:text-orange-500 transition-colors"
            >
              Home
            </button>
            
            <div className="relative">
              <button
                onClick={() => setIsCoursesOpen(!isCoursesOpen)}
                className="flex items-center text-gray-700 hover:text-orange-500 transition-colors"
              >
                Courses
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {isCoursesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border">
                  <button 
                    onClick={() => {
                      onNavigate?.('all-courses');
                      setIsCoursesOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                  >
                    All Courses
                  </button>
                  <button 
                    onClick={() => {
                      onNavigate?.('courses');
                      setIsCoursesOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                  >
                    Python for Beginners
                  </button>
                  <button 
                    onClick={() => {
                      onNavigate?.('courses');
                      setIsCoursesOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                  >
                    JavaScript Mastery
                  </button>
                  <button 
                    onClick={() => {
                      onNavigate?.('courses');
                      setIsCoursesOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                  >
                    React Development
                  </button>
                  <button 
                    onClick={() => {
                      onNavigate?.('courses');
                      setIsCoursesOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                  >
                    Data Science
                  </button>
                </div>
              )}
            </div>
            
            <button 
              onClick={() => {
                onNavigate?.('home');
                setTimeout(() => handleSmoothScroll('features'), 100);
              }}
              className="text-gray-700 hover:text-orange-500 transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => {
                onNavigate?.('home');
                setTimeout(() => handleSmoothScroll('testimonials'), 100);
              }}
              className="text-gray-700 hover:text-orange-500 transition-colors"
            >
              Instructors
            </button>
            {/* <button 
              onClick={() => {
                onNavigate?.('home');
                setTimeout(() => handleSmoothScroll('pricing'), 100);
              }}
              className="text-gray-700 hover:text-orange-500 transition-colors"
            >
              Pricing
            </button> */}
            <button 
              onClick={() => { navigate('/blog')}}
              className="text-gray-700 hover:text-orange-500 transition-colors"
            >
              Blog
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4 text-center">
              <button 
                onClick={() => {
                  onNavigate?.('home');
                  setIsMenuOpen(false);
                }}
                className="text-gray-700 hover:text-orange-500 transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('all-courses');
                  setIsMenuOpen(false);
                }}
                className="text-gray-700 hover:text-orange-500 transition-colors"
              >
                Courses
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('home');
                  setIsMenuOpen(false);
                  setTimeout(() => handleSmoothScroll('features'), 100);
                }}
                className="text-gray-700 hover:text-orange-500 transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('home');
                  setIsMenuOpen(false);
                  setTimeout(() => handleSmoothScroll('testimonials'), 100);
                }}
                className="text-gray-700 hover:text-orange-500 transition-colors"
              >
                Instructors
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('home');
                  setIsMenuOpen(false);
                  setTimeout(() => handleSmoothScroll('pricing'), 100);
                }}
                className="text-gray-700 hover:text-orange-500 transition-colors"
              >
                Pricing
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;