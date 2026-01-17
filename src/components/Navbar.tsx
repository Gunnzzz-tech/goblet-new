import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, Menu, X, User, LogOut, FileText, MessageSquare, BarChart } from 'lucide-react';
import { useAuth } from '../lib/auth-context';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeButton, setActiveButton] = useState('');
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  // Close modal when user becomes authenticated
  useEffect(() => {
    if (isAuthenticated) {
      setShowAuthModal(false);
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleButtonPress = (buttonName) => {
    setActiveButton(buttonName);
    // Reset after animation
    setTimeout(() => {
      setActiveButton('');
    }, 200);
  };

  // Common button style for all navigation buttons
  const getButtonClass = (buttonName) => `
    px-4 py-2
    text-sm font-medium
    rounded-lg
    bg-gray-50
    border border-gray-200
    shadow-sm
    transition-all duration-150
    hover:bg-gray-100 hover:shadow-md
    active:bg-gray-200 active:translate-y-[1px]
    ${activeButton === buttonName ? 'bg-gray-200 shadow-inner' : ''}
    text-gray-700 hover:text-gray-900
    flex items-center gap-2
  `;

  return (
    <>
      <nav className="bg-white shadow-lg top-0 z-50 sticky">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo on the left */}
            <div className="flex items-center">
              <Link to="/about-us" className="flex items-center">
                <span className="text-2xl font-bold text-gray-900">joblet.ai</span>
              </Link>
            </div>

            {/* Centered Navigation */}
            <div className="hidden md:flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
              <nav className="flex space-x-4 py-3 items-center">
                {/* Find Jobs Button */}
                <Link
                  to="/"
                  onClick={() => handleButtonPress('find-jobs')}
                  className={getButtonClass('find-jobs')}
                >
                  
                  Find Jobs
                </Link>

                {/* Post a Job Button */}
                <Link
                  to="/post-job"
                  onClick={() => handleButtonPress('post-job')}
                  className={getButtonClass('post-job')}
                >
                  
                  Post a Job
                </Link>

                {/* Blogs Button */}
                <Link
                  to="/blog"
                  onClick={() => handleButtonPress('blogs')}
                  className={getButtonClass('blogs')}
                >
                  
                  Blogs
                </Link>

                {/* Contact Button */}
                <Link
                  to="/contact"
                  onClick={() => handleButtonPress('contact')}
                  className={getButtonClass('contact')}
                >
                  
                  Contact
                </Link>

                {/* Employer Dashboard Button */}
                {isAuthenticated && user?.role === 'EMPLOYER' && (
                  <Link
                    to="/employer/dashboard"
                    onClick={() => handleButtonPress('dashboard')}
                    className={getButtonClass('dashboard')}
                  >
                    <BarChart className="h-4 w-4" />
                    Dashboard
                  </Link>
                )}
              </nav>
            </div>

            {/* Auth buttons on the right */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200">
                    <User className="h-5 w-5 text-gray-500" />
                    <span className="text-sm text-gray-700">
                      {user?.firstName} {user?.lastName}
                    </span>
                  </div>
                  <button 
                    onClick={handleLogout} 
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 border border-blue-700 shadow-sm hover:bg-blue-700 hover:shadow-md active:bg-blue-800 active:translate-y-[1px] transition-all duration-150 text-white"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="pt-4 pb-3 space-y-2 px-4">
              {/* Mobile Navigation Buttons */}
              <Link
                to="/"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleButtonPress('find-jobs');
                }}
                className="block w-full px-4 py-3 text-base font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900 flex items-center gap-3"
              >
                
                Find Jobs
              </Link>

              <Link
                to="/post-job"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleButtonPress('post-job');
                }}
                className="block w-full px-4 py-3 text-base font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900 flex items-center gap-3"
              >
                <svg 
                  className="h-5 w-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Post a Job
              </Link>

              <Link
                to="/blog"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleButtonPress('blogs');
                }}
                className="block w-full px-4 py-3 text-base font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900 flex items-center gap-3"
              >
                
                Blogs
              </Link>

              <Link
                to="/contact"
                onClick={() => {
                  setIsMenuOpen(false);
                  handleButtonPress('contact');
                }}
                className="block w-full px-4 py-3 text-base font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900 flex items-center gap-3"
              >
                
                Contact
              </Link>

              {isAuthenticated && user?.role === 'EMPLOYER' && (
                <Link
                  to="/employer/dashboard"
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleButtonPress('dashboard');
                  }}
                  className="block w-full px-4 py-3 text-base font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900 flex items-center gap-3"
                >
                  <BarChart className="h-5 w-5" />
                  Dashboard
                </Link>
              )}
            </div>

            {/* Auth section in mobile menu */}
            <div className="pt-4 pb-4 border-t border-gray-200">
              {isAuthenticated ? (
                <div className="px-4 space-y-3">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-200">
                    <User className="h-5 w-5 text-gray-500" />
                    <span className="text-sm text-gray-700">
                      {user?.firstName} {user?.lastName}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full px-4 py-3 text-base font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="px-4 space-y-3">
                  <button
                    onClick={() => {
                      setShowAuthModal(true);
                      setIsMenuOpen(false);
                    }}
                    className="w-full px-4 py-3 text-base font-medium rounded-lg bg-gray-50 border border-gray-200 shadow-sm hover:bg-gray-100 hover:shadow-md active:bg-gray-200 active:translate-y-[1px] transition-all duration-150 text-gray-700 hover:text-gray-900"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setShowAuthModal(true);
                      setIsMenuOpen(false);
                    }}
                    className="w-full px-4 py-3 text-base font-medium rounded-lg bg-blue-600 border border-blue-700 shadow-sm hover:bg-blue-700 hover:shadow-md active:bg-blue-800 active:translate-y-[1px] transition-all duration-150 text-white"
                  >
                    Get Started
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode="login"
      />
    </>
  );
}