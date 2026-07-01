import { Link } from 'react-router-dom';
import { FaGraduationCap, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                <FaGraduationCap className="text-black text-sm" />
              </div>
              <span className="font-bold text-lg">BSc Cognitive Innoverse</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Empowering students through cognitive science, technology, and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-300">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/courses', label: 'Courses' },
                { to: '/staff', label: 'Staff Details' },
                { to: '/alumni', label: 'Alumni' },
                { to: '/achievements', label: 'Achievements' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-gray-400 hover:text-white transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-300">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <FaEnvelope size={12} /> csdept@college.edu
              </li>
              <li className="flex items-center gap-2">
                <FaPhone size={12} /> +91 98765 43210
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} BSc Cognitive Innoverse Portal. All rights reserved.</p>
          <p>Built with ❤️ for Education</p>
        </div>
      </div>
    </footer>
  );
}
