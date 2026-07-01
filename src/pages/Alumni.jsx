import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedin, FaBriefcase, FaMapMarkerAlt, FaQuoteLeft } from 'react-icons/fa';
import axios from 'axios';

export default function Alumni() {
  const [alumniList, setAlumniList] = useState([]);
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/admin/alumni');
        setAlumniList(data);
      } catch (err) {
        console.error("Failed to load alumni", err);
      }
    };
    fetchAlumni();
  }, []);
  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Hero Banner */}
      <div className="bg-black text-white py-16 px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-extrabold mb-3"
        >
          Alumni Network
        </motion.h1>
        <p className="text-gray-400 max-w-xl mx-auto text-base">
          BSc Cognitive Innoverse — celebrating graduates making a difference globally.
        </p>
      </div>

      {/* Stats Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-3 divide-x divide-gray-200 text-center">
          {[
            { label: 'Total Alumni', value: '2,400+' },
            { label: 'Companies', value: '150+' },
            { label: 'Countries', value: '18+' },
          ].map((s, i) => (
            <div key={i} className="px-4">
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Alumni Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-8">
          <span className="w-1 h-6 bg-black rounded-full inline-block" />
          Featured Alumni
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {alumniList.length === 0 ? (
            <div className="col-span-full text-center py-20 text-gray-500">
              <FaBriefcase className="mx-auto text-5xl text-gray-200 mb-4" />
              <p>No alumni profiles added yet.</p>
            </div>
          ) : (
            alumniList.map((person, i) => (
              <motion.div
                key={person._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setSelectedAlumni(person)}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-black hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                {/* Avatar */}
                <div className="flex items-center gap-4 mb-4">
                  {person.photoUrl ? (
                    <img src={`http://localhost:5000${person.photoUrl}`} alt={person.name} className="w-14 h-14 rounded-full object-cover border border-gray-200 shadow" />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center text-white text-xl font-bold shadow flex-shrink-0 group-hover:bg-gray-800 transition">
                      {person.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-gray-900 text-base line-clamp-1">{person.name}</h3>
                    <span className="text-xs text-gray-400 font-medium">Batch of {person.batch}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 text-sm text-gray-500 mt-5">
                  <div className="flex items-start gap-2">
                    <FaBriefcase size={14} className="text-gray-400 mt-0.5 shrink-0" />
                    <span className="line-clamp-2">{person.role} at <span className="font-semibold text-gray-700">{person.company}</span></span>
                  </div>
                </div>

                {/* Connect */}
                <div className="mt-6 flex items-center text-xs font-semibold text-gray-500 group-hover:text-black transition">
                  View full profile &rarr;
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Expand Modal */}
      <AnimatePresence>
        {selectedAlumni && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm"
            onClick={() => setSelectedAlumni(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              className="bg-white rounded-3xl p-6 md:p-10 max-w-3xl w-full shadow-2xl relative overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedAlumni(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition text-gray-600 hover:text-black z-10"
              >
                ✕
              </button>
              
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-5/12 shrink-0">
                  {selectedAlumni.photoUrl ? (
                    <img 
                      src={`http://localhost:5000${selectedAlumni.photoUrl}`} 
                      alt={selectedAlumni.name} 
                      className="w-full aspect-square object-cover rounded-3xl shadow-md border border-gray-100" 
                    />
                  ) : (
                    <div className="w-full aspect-square bg-gray-900 rounded-3xl flex items-center justify-center text-white text-8xl font-bold shadow-md">
                      {selectedAlumni.name.charAt(0)}
                    </div>
                  )}
                </div>
                
                <div className="flex-1 pt-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-bold mb-4 border border-blue-100">
                    Batch of {selectedAlumni.batch}
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 leading-tight">
                    {selectedAlumni.name}
                  </h2>
                  <p className="text-lg text-gray-500 font-medium mb-6 flex items-center gap-2">
                    <FaBriefcase className="text-gray-400" /> {selectedAlumni.role} at {selectedAlumni.company}
                  </p>
                  
                  <div className="relative bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-6">
                    <FaQuoteLeft className="text-gray-200 text-3xl absolute top-4 left-4" />
                    <p className="text-gray-700 leading-relaxed italic relative z-10 pt-4 px-2">
                      {selectedAlumni.description || 'Proud alumni of the BSc Cognitive Innoverse department. Making a great impact in the industry.'}
                    </p>
                  </div>
                  
                  {selectedAlumni.linkedinUrl ? (
                    <a 
                      href={selectedAlumni.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-max px-6 flex items-center justify-center gap-2 text-sm font-semibold bg-[#0A66C2] hover:bg-[#004182] text-white py-3 rounded-xl transition shadow"
                    >
                      <FaLinkedin size={16} /> Connect on LinkedIn
                    </a>
                  ) : (
                    <button disabled className="w-full sm:w-max px-6 flex items-center justify-center gap-2 text-sm font-semibold bg-gray-300 text-gray-500 py-3 rounded-xl cursor-not-allowed">
                      <FaLinkedin size={16} /> LinkedIn Not Available
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
