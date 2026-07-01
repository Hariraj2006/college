import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Assignment from './pages/Assignment';
import Admin from './pages/Admin';
import Alumni from './pages/Alumni';
import AchievementGallery from './pages/AchievementGallery';
import Courses from './pages/Courses';
import Staff from './pages/Staff';
import Materials from './pages/Materials';
import Marks from './pages/Marks';
import { useTranslation } from 'react-i18next';
import AIChat from './components/AIChat';

// Simple placeholder pages for navbar links not yet fully built
const ComingSoon = ({ title }) => (
  <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white text-gray-900">
    <div className="text-center px-4">
      <h1 className="text-4xl font-extrabold mb-3">{title}</h1>
      <p className="text-gray-500 text-lg">This section is coming soon. Stay tuned!</p>
    </div>
  </div>
);

function App() {
  const { i18n } = useTranslation();

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/marks" element={<Marks />} />
            <Route path="/assignments" element={<Assignment />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/achievements" element={<AchievementGallery />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/staff" element={<Staff />} />
          </Routes>
        </main>
        <AIChat />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
