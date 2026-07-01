import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { FaBars, FaTimes, FaGraduationCap } from 'react-icons/fa';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/staff', label: 'Staff Details' },
  { to: '/alumni', label: 'Alumni' },
  { to: '/achievements', label: 'Achievements' },
];

export default function Navbar() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'ta' : 'en');
  };

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  let displayLinks = navLinks;
  if (user) {
    if (user.role === 'admin' || user.role === 'staff') {
      displayLinks = [
        { to: '/admin', label: 'Admin Panel' },
        ...navLinks
      ];
    } else if (user.role === 'student') {
      displayLinks = [
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/attendance', label: 'Attendance' },
        { to: '/assignments', label: 'Assignments' },
        { to: '/materials', label: 'Materials' },
      ];
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center shadow group-hover:bg-gray-800 transition">
              <FaGraduationCap className="text-white text-sm" />
            </div>
            <span className="text-black font-bold text-lg tracking-tight">
              BSc <span className="text-gray-500">Cognitive Innoverse</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {displayLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.to)
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:text-black hover:bg-gray-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="text-gray-600 hover:text-black text-sm font-medium border border-gray-300 hover:border-black px-3 py-1.5 rounded-lg transition"
            >
              {i18n.language === 'en' ? 'தமிழ்' : 'EN'}
            </button>
            {user ? (
              <button
                onClick={handleLogout}
                className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-sm font-semibold px-5 py-2 rounded-lg transition-all shadow-sm"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-black hover:bg-gray-800 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-all hover:scale-105 shadow"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-600 hover:text-black p-2 rounded-lg hover:bg-gray-100 transition"
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-2">
          {displayLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                isActive(link.to)
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 flex items-center gap-3">
            <button onClick={toggleLang} className="text-gray-600 text-sm border border-gray-300 px-3 py-1.5 rounded-lg">
              {i18n.language === 'en' ? 'தமிழ்' : 'EN'}
            </button>
            {user ? (
              <button onClick={handleLogout} className="bg-red-50 border border-red-200 text-red-600 text-sm font-semibold px-5 py-2 rounded-lg">
                Logout
              </button>
            ) : (
              <Link to="/login" onClick={() => setIsOpen(false)} className="bg-black text-white text-sm font-semibold px-5 py-2 rounded-lg">
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
