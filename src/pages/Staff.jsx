import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher } from 'react-icons/fa';
import axios from 'axios';

export default function Staff() {
  const [staffList, setStaffList] = useState([]);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/admin/staff');
        setStaffList(data);
      } catch (error) {
        console.error('Failed to fetch staff:', error);
      }
    };
    fetchStaff();
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Our Faculty</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Meet the exceptional educators and professionals driving our department.
          </p>
        </div>

        {staffList.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No staff details have been added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {staffList.map((staff, i) => (
              <motion.div
                key={staff._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-gray-200 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-square w-full bg-gray-100 flex items-center justify-center">
                  {staff.photoUrl ? (
                    <img src={`http://localhost:5000${staff.photoUrl}`} alt={staff.name} className="w-full h-full object-cover" />
                  ) : (
                    <FaChalkboardTeacher className="text-gray-300 text-6xl" />
                  )}
                </div>
                
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{staff.name}</h3>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">{staff.designation || 'Faculty'}</p>
                  <p className="text-gray-600 text-sm line-clamp-3">{staff.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
