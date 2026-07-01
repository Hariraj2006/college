import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaMedal, FaStar, FaAward } from 'react-icons/fa';
import axios from 'axios';

const categories = ['All', 'Project', 'Coding', 'Hackathon', 'Research', 'Internship', 'Cultural', 'Other'];

export default function AchievementGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [dbAchievements, setDbAchievements] = useState([]);
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/admin/achievements');
        const formatted = data.map(item => ({
          id: item._id,
          name: item.studentName,
          batch: 'N/A',
          award: item.title,
          event: item.event,
          details: item.details,
          category: 'Other',
          icon: <FaTrophy className="text-yellow-500" size={22} />,
          photoUrl: item.photoUrl,
        }));
        setDbAchievements(formatted);
      } catch (err) {
        console.error("Failed to load achievements", err);
      }
    };
    fetchAchievements();
  }, []);

  const filtered =
    activeCategory === 'All'
      ? dbAchievements
      : dbAchievements.filter((a) => a.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Hero */}
      <div className="bg-black text-white py-16 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-3">
            BSc Cognitive Innoverse
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Achievement Gallery</h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Honoring our students' excellence in academics, competitions, research & beyond.
          </p>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-3 divide-x divide-gray-200 text-center">
          {[
            { label: 'Total Awards', value: '320+' },
            { label: 'National Ranks', value: '45+' },
            { label: 'Publications', value: '28+' },
          ].map((s, i) => (
            <div key={i} className="px-4">
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-black hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Achievement Cards Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <FaTrophy className="mx-auto text-5xl text-gray-200 mb-4" />
            <p className="text-gray-500 text-lg">No achievements uploaded yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-16">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setSelectedAchievement(item)}
                className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-black hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                {/* Top Row */}
                <div className="flex items-start justify-between mb-4">
                  {item.photoUrl ? (
                    <img src={`http://localhost:5000${item.photoUrl}`} alt={item.name} className="w-12 h-12 rounded-full object-cover border border-gray-200 shadow-sm" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold text-base group-hover:bg-black transition shadow-sm">
                      {item.name.charAt(0)}
                    </div>
                  )}
                  <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
                    {item.icon}
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-bold text-gray-900 text-sm mb-0.5">{item.name}</h3>
                
                <div className="mt-3">
                  <p className="text-sm font-semibold text-gray-800 leading-tight mb-1 line-clamp-2">{item.award}</p>
                  <p className="text-xs text-gray-500 line-clamp-1">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Expand Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm"
            onClick={() => setSelectedAchievement(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              className="bg-white rounded-3xl p-6 md:p-10 max-w-3xl w-full shadow-2xl relative overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedAchievement(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition text-gray-600 hover:text-black z-10"
              >
                ✕
              </button>
              
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-5/12 shrink-0">
                  {selectedAchievement.photoUrl ? (
                    <img 
                      src={`http://localhost:5000${selectedAchievement.photoUrl}`} 
                      alt={selectedAchievement.name} 
                      className="w-full aspect-[4/5] object-cover rounded-2xl shadow-md border border-gray-100" 
                    />
                  ) : (
                    <div className="w-full aspect-[4/5] bg-gray-900 rounded-2xl flex items-center justify-center text-white text-8xl font-bold shadow-md">
                      {selectedAchievement.name.charAt(0)}
                    </div>
                  )}
                </div>
                
                <div className="flex-1 pt-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-600 rounded-full text-sm font-bold mb-5 border border-yellow-100">
                    {selectedAchievement.icon} {selectedAchievement.category} Achievement
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 leading-tight">
                    {selectedAchievement.award}
                  </h2>
                  <p className="text-lg text-gray-500 font-medium mb-6 flex items-center gap-2">
                    {selectedAchievement.event}
                  </p>
                  
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 mb-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold text-lg">
                      {selectedAchievement.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-0.5">Awarded To</p>
                      <p className="text-lg font-bold text-gray-900">{selectedAchievement.name}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm uppercase tracking-wider font-bold text-gray-400 mb-3">About the Achievement</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {selectedAchievement.details || 'No additional details provided for this achievement. The student has shown exceptional performance and dedication.'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
