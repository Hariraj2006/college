import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCloudUploadAlt, FaFilePdf, FaCheckCircle } from 'react-icons/fa';
import axios from 'axios';

export default function Assignment() {
  const [activeTab, setActiveTab] = useState('pending');
  const [dbAssignments, setDbAssignments] = useState([]);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/admin/assignments');
        const formatted = data.map(item => ({
          id: item._id,
          subject: item.subject,
          title: item.title,
          description: item.description,
          dueDate: new Date(item.dueDate).toLocaleDateString(),
          status: 'pending' // For this mock, all new DB assignments appear as pending
        }));
        setDbAssignments(formatted);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAssignments();
  }, []);

  const staticAssignments = [
    { id: 1, subject: 'Web Technology', title: 'React JS Project', dueDate: '2023-10-25', status: 'pending' },
    { id: 2, subject: 'Database Management', title: 'ER Diagram Design', dueDate: '2023-10-20', status: 'pending' },
    { id: 3, subject: 'Computer Networks', title: 'Socket Programming', dueDate: '2023-10-10', status: 'submitted' },
  ];

  const allAssignments = [...dbAssignments, ...staticAssignments];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Assignments</h1>

      <div className="flex gap-4 border-b border-gray-200 mb-8">
        <button 
          className={`pb-3 px-2 font-medium transition-colors relative ${activeTab === 'pending' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('pending')}
        >
          Pending
          {activeTab === 'pending' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
        </button>
        <button 
          className={`pb-3 px-2 font-medium transition-colors relative ${activeTab === 'submitted' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('submitted')}
        >
          Submitted
          {activeTab === 'submitted' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
        </button>
      </div>

      <div className="grid gap-6">
        {allAssignments.filter(a => a.status === activeTab).map((assignment, index) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            key={assignment.id} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md uppercase tracking-wider">{assignment.subject}</span>
              <h3 className="text-xl font-bold text-gray-800 mt-2">{assignment.title}</h3>
              {assignment.description && <p className="text-sm text-gray-600 mt-1">{assignment.description}</p>}
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                Due: {assignment.dueDate}
              </p>
            </div>

            {activeTab === 'pending' ? (
              <div className="flex items-center gap-4 w-full md:w-auto">
                <label className="flex-1 md:flex-none cursor-pointer flex items-center justify-center gap-2 px-6 py-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-colors text-gray-600 font-medium text-sm">
                  <FaCloudUploadAlt size={20} />
                  Choose File
                  <input type="file" className="hidden" />
                </label>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium shadow-md hover:bg-blue-700 transition-colors">
                  Submit
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 bg-green-50 text-green-700 px-4 py-2 rounded-lg font-medium">
                <FaCheckCircle /> Submitted
              </div>
            )}
          </motion.div>
        ))}
        {allAssignments.filter(a => a.status === activeTab).length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No {activeTab} assignments found.
          </div>
        )}
      </div>
    </div>
  );
}
