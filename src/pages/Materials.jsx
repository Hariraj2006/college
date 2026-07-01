import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFilePdf, FaDownload, FaFileAlt } from 'react-icons/fa';
import axios from 'axios';

export default function Materials() {
  const [materials, setMaterials] = useState([]);

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/admin/materials');
        setMaterials(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMaterials();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Study Materials</h1>
      
      {materials.length === 0 ? (
        <div className="text-center py-20">
          <FaFileAlt className="mx-auto text-5xl text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">No study materials have been uploaded yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((material, index) => (
            <motion.div
              key={material._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-black transition-all flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-50 text-red-500 rounded-xl">
                  <FaFilePdf size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 line-clamp-2">{material.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">Uploaded {new Date(material.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="mt-auto pt-4">
                <a
                  href={`http://localhost:5000${material.fileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-gray-50 hover:bg-black hover:text-white border border-gray-200 rounded-xl text-sm font-medium transition-colors"
                >
                  <FaDownload /> Download
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
