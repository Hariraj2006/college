import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaStar } from 'react-icons/fa';
import axios from 'axios';

export default function Marks() {
  const [marksData, setMarksData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || !user.registerNumber) return;

        const { data } = await axios.get('http://localhost:5000/api/admin/marks');
        // Filter marks for the logged-in student
        const studentMarks = data.filter(record => record.student?.registerNumber === user.registerNumber);
        setMarksData(studentMarks);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMarks();
  }, []);

  // Helper to group marks by exam type or subject
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Internal Marks</h1>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500">Loading marks...</div>
      ) : marksData.length === 0 ? (
        <div className="text-center py-20 text-gray-500 bg-white rounded-3xl border border-gray-100 shadow-sm">
          <FaTrophy className="mx-auto text-5xl text-gray-200 mb-4" />
          <p className="text-lg font-medium text-gray-600">No marks available yet.</p>
          <p className="text-sm mt-2">Your internal marks will appear here once uploaded by the admin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marksData.map((mark, i) => {
            const percentage = Math.round((mark.score / mark.maxScore) * 100);
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={mark._id} 
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase tracking-wider">
                      {mark.examType}
                    </span>
                    <FaStar className={percentage >= 75 ? 'text-yellow-400' : 'text-gray-300'} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mt-2 leading-tight">{mark.subject}</h3>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-100 flex items-end justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Score Obtained</p>
                    <p className="text-3xl font-black text-gray-900 tracking-tight">
                      {mark.score} <span className="text-lg text-gray-400 font-medium">/ {mark.maxScore}</span>
                    </p>
                  </div>
                  <div className={`text-xl font-bold ${percentage >= 50 ? 'text-green-500' : 'text-red-500'}`}>
                    {percentage}%
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  );
}
