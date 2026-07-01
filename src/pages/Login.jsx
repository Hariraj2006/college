import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
        role
      });
      // Save token (in real app, save to localStorage/context)
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      if (role === 'student') window.location.href = '/dashboard';
      else window.location.href = '/admin';
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check credentials.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200"
      >
        {/* Header */}
        <div className="bg-black p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
          <p className="text-gray-400 text-sm">Login to access your dashboard</p>
        </div>

        <div className="p-8">
          {/* Role Toggle */}
          <div className="flex rounded-lg bg-gray-100 p-1 mb-8">
            <button
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                role === 'student' ? 'bg-black text-white shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setRole('student')}
            >
              Student
            </button>
            <button
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                role === 'admin' ? 'bg-black text-white shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setRole('admin')}
            >
              Staff / Admin
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">{error}</div>}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>
            <div className="flex justify-end">
              <a href="#" className="text-sm text-gray-500 hover:text-black hover:underline transition">
                Forgot password?
              </a>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-black hover:bg-gray-800 text-white rounded-xl font-semibold shadow transition-all active:scale-[0.98]"
            >
              Login
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
