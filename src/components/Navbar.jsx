import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User, LogOut, Plus, Search, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SS</span>
              </div>
              <span className="text-xl font-bold text-gray-900">SkillSwap</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/skills" className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-1">
              <Search className="w-4 h-4" />
              <span>Browse Skills</span>
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/create-skill" className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-1">
                  <Plus className="w-4 h-4" />
                  <span>Post Skill</span>
                </Link>
                <button className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-1">
                  <MessageCircle className="w-4 h-4" />
                  <span>Messages</span>
                </button>
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors">
                    <User className="w-4 h-4" />
                    <span>{user?.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link to={`/profile/${user?.id}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      My Profile
                    </Link>
                    <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Dashboard
                    </Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2">
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-indigo-600 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-indigo-600 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link to="/skills" className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-2">
                <Search className="w-4 h-4" />
                <span>Browse Skills</span>
              </Link>
              
              {isAuthenticated ? (
                <>
                  <Link to="/create-skill" className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-2">
                    <Plus className="w-4 h-4" />
                    <span>Post Skill</span>
                  </Link>
                  <button className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>Messages</span>
                  </button>
                  <Link to={`/profile/${user?.id}`} className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>My Profile</span>
                  </Link>
                  <Link to="/dashboard" className="text-gray-700 hover:text-indigo-600 transition-colors">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-2">
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-indigo-600 transition-colors">
                    Login
                  </Link>
                  <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-center">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;