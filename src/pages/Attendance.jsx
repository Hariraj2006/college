import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import axios from 'axios';

export default function Attendance() {
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || !user.registerNumber) return;

        const { data } = await axios.get('http://localhost:5000/api/admin/attendance');
        // Filter attendance records that belong to the logged-in student
        const studentAttendance = data.filter(record => record.student?.registerNumber === user.registerNumber);
        
        // Format them
        const formatted = studentAttendance.map(item => {
          const total = item.totalWorkingDays || 1;
          const present = item.presentDays || 0;
          return {
            id: item._id,
            name: `${item.subject} (${item.month})`,
            present: present,
            absent: item.absentDays || 0,
            total: total,
            percentage: Math.round((present / total) * 100)
          };
        });

        setAttendanceData(formatted);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Attendance</h1>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500">Loading attendance data...</div>
      ) : attendanceData.length === 0 ? (
        <div className="text-center py-20 text-gray-500 bg-white rounded-3xl border border-gray-100 shadow-sm">
          <FaCheckCircle className="mx-auto text-5xl text-gray-200 mb-4" />
          <p className="text-lg font-medium text-gray-600">No attendance records found.</p>
          <p className="text-sm mt-2">Your attendance will appear here once uploaded by the admin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {attendanceData.map((sub, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={sub.id} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-gray-800">{sub.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${sub.percentage >= 75 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {sub.percentage}%
              </span>
            </div>
            
            <div className="w-full bg-gray-100 rounded-full h-2.5 mb-6">
              <div 
                className={`h-2.5 rounded-full ${sub.percentage >= 75 ? 'bg-green-500' : 'bg-red-500'}`} 
                style={{ width: `${sub.percentage}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-sm">
              <div className="flex items-center gap-1 text-gray-600">
                <FaCheckCircle className="text-green-500" />
                <span>Present: {sub.present}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <FaTimesCircle className="text-red-500" />
                <span>Absent: {sub.absent}</span>
              </div>
              <div className="text-gray-500 font-medium">
                Total: {sub.total}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      )}
    </div>
  );
}
