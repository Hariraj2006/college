import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBook, FaDownload } from 'react-icons/fa';
import axios from 'axios';

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/admin/courses');
        setCourses(data);
      } catch (error) {
        console.error('Failed to fetch courses:', error);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Our Courses</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore the curriculum and materials provided by the department.
          </p>
        </div>

        {courses.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No courses have been added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, i) => (
              <motion.div
                key={course._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 border border-gray-200 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {course.photoUrl ? (
                  <div className="h-48 w-full bg-gray-200">
                    <img src={`http://localhost:5000${course.photoUrl}`} alt={course.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="h-48 w-full bg-black flex items-center justify-center">
                    <FaBook className="text-gray-600 text-5xl" />
                  </div>
                )}
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-6 flex-1">{course.description}</p>
                  
                  {course.materialUrl && (
                    <a
                      href={`http://localhost:5000${course.materialUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm font-medium hover:bg-black hover:text-white hover:border-black transition-colors"
                    >
                      <FaDownload /> Download Material
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
