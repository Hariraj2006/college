import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaClipboardList, FaFileAlt, FaBullhorn, FaBookOpen, FaBook, FaChalkboardTeacher, FaUserGraduate, FaTrophy, FaCloudUploadAlt, FaStar } from 'react-icons/fa';
import axios from 'axios';
import { useEffect } from 'react';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('students');
  const [listData, setListData] = useState([]);

  useEffect(() => {
    fetchData(activeTab);
  }, [activeTab]);

  const fetchData = async (tab) => {
    try {
      if (tab === 'notices') {
        setListData([]);
        return;
      }
      const apiEndpoint = tab === 'files' ? 'materials' : tab;
      const { data } = await axios.get(`http://localhost:5000/api/admin/${apiEndpoint}`);
      setListData(data);
    } catch (err) {
      console.error(err);
      setListData([]);
    }
  };

  const handleDelete = async (tab, id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try {
      const apiEndpoint = tab === 'files' ? 'materials' : tab;
      await axios.delete(`http://localhost:5000/api/admin/${apiEndpoint}/${id}`);
      fetchData(tab);
    } catch (err) {
      alert('Error deleting: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleSubmit = async (e, endpoint) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    if (endpoint === 'attendance') {
      const period = formData.get('period');
      const subjectName = formData.get('subjectName');
      if (period && subjectName) {
        formData.set('subject', `${period} - ${subjectName}`);
      }
    }

    try {
      await axios.post(`http://localhost:5000/api/admin/${endpoint}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Successfully added!');
      e.target.reset();
      fetchData(activeTab);
    } catch (error) {
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };

  const tabs = [
    { id: 'students', label: 'Students', icon: <FaUsers /> },
    { id: 'attendance', label: 'Attendance Upload', icon: <FaClipboardList /> },
    { id: 'marks', label: 'Internal Marks', icon: <FaStar /> },
    { id: 'notices', label: 'Notices', icon: <FaBullhorn /> },
    { id: 'files', label: 'Materials', icon: <FaFileAlt /> },
    { id: 'assignments', label: 'Assignments', icon: <FaBookOpen /> },
    { id: 'courses', label: 'Courses', icon: <FaBook /> },
    { id: 'staff', label: 'Staff Details', icon: <FaChalkboardTeacher /> },
    { id: 'alumni', label: 'Alumni', icon: <FaUserGraduate /> },
    { id: 'achievements', label: 'Achievements', icon: <FaTrophy /> },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-64px)] bg-gray-50">
      
      {/* Mobile Tabs Menu */}
      <div className="md:hidden bg-white border-b border-gray-200 overflow-x-auto hide-scrollbar">
        <div className="flex px-4 py-3 gap-2 whitespace-nowrap">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.id === 'staff') {
                  const code = window.prompt("Enter passcode to access Staff Management:");
                  if (code === "124") {
                    setActiveTab(tab.id);
                  } else if (code !== null) {
                    alert("Incorrect passcode! Access Denied.");
                  }
                } else {
                  setActiveTab(tab.id);
                }
              }}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-black text-white shadow'
                  : 'text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 hidden md:block">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Admin Panel</h2>
          <p className="text-xs text-gray-400 mt-1">Manage Department</p>
        </div>
        <nav className="mt-3 flex flex-col gap-1 px-3">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.id === 'staff') {
                  const code = window.prompt("Enter passcode to access Staff Management:");
                  if (code === "124") {
                    setActiveTab(tab.id);
                  } else if (code !== null) {
                    alert("Incorrect passcode! Access Denied.");
                  }
                } else {
                  setActiveTab(tab.id);
                }
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-black text-white shadow'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-black'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8 overflow-x-hidden">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 min-h-full"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 capitalize">{activeTab} Management</h2>

          <div className="max-w-2xl">
            {activeTab === 'students' && (
              <div className="space-y-8">
                <form onSubmit={(e) => handleSubmit(e, 'students')} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input name="name" type="text" placeholder="Student Name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition" />
                    <input name="registerNumber" type="text" placeholder="Register Number" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input name="email" type="email" placeholder="Email Address" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition" />
                    <input name="year" type="number" placeholder="Year (e.g. 1, 2, 3, 4)" min="1" max="4" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition" />
                  </div>
                  <input name="password" type="text" placeholder="Set Student Password" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-200 outline-none transition" />
                  <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Add Student</button>
                </form>

              </div>
            )}

            {activeTab === 'notices' && (
              <div className="space-y-4">
                <input type="text" placeholder="Notice Title" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                <textarea placeholder="Notice Content" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none resize-none transition" />
                <button className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Publish Notice</button>
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Individual Student Attendance Update</h3>
                  <form onSubmit={(e) => handleSubmit(e, 'attendance')} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input name="studentRegNo" type="text" placeholder="Student Reg No" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                      <select name="month" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none bg-white transition" required>
                        <option value="">Select Month</option>
                        <option value="January">January</option>
                        <option value="February">February</option>
                        <option value="March">March</option>
                        <option value="April">April</option>
                        <option value="May">May</option>
                        <option value="June">June</option>
                        <option value="July">July</option>
                        <option value="August">August</option>
                        <option value="September">September</option>
                        <option value="October">October</option>
                        <option value="November">November</option>
                        <option value="December">December</option>
                      </select>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <select name="period" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none bg-white transition" required>
                        <option value="">Select Period (1 to 5)</option>
                        <option value="Period 1">Period 1</option>
                        <option value="Period 2">Period 2</option>
                        <option value="Period 3">Period 3</option>
                        <option value="Period 4">Period 4</option>
                        <option value="Period 5">Period 5</option>
                      </select>
                      <input name="subjectName" type="text" placeholder="Subject Name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input name="totalWorkingDays" type="number" placeholder="Total Working Days" min="0" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                      <input name="presentDays" type="number" placeholder="Present Days" min="0" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                      <input name="absentDays" type="number" placeholder="Absent Days" min="0" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                    </div>
                    
                    <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Update Attendance</button>
                  </form>
                </div>
              </div>
            )}

            {activeTab === 'marks' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Internal Marks Upload</h3>
                  <form onSubmit={(e) => handleSubmit(e, 'marks')} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input name="studentRegNo" type="text" placeholder="Student Reg No" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                      <select name="examType" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none bg-white transition" required>
                        <option value="">Select Exam</option>
                        <option value="Internal 1">Internal Assessment 1</option>
                        <option value="Internal 2">Internal Assessment 2</option>
                        <option value="Model Exam">Model Exam</option>
                      </select>
                    </div>
                    
                    <input name="subject" type="text" placeholder="Subject Name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input name="score" type="number" placeholder="Marks Obtained" min="0" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                      <input name="maxScore" type="number" placeholder="Maximum Marks (e.g. 50 or 100)" min="1" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                    </div>
                    
                    <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Upload Marks</button>
                  </form>
                </div>
              </div>
            )}

            {activeTab === 'files' && (
              <form onSubmit={(e) => handleSubmit(e, 'materials')} className="space-y-4">
                <input name="title" type="text" placeholder="Material Title" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" required />
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center hover:border-black hover:bg-gray-50 cursor-pointer transition relative">
                  <input name="file" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".pdf,.ppt,.pptx" required />
                  <FaFileAlt className="mx-auto text-4xl text-gray-400 mb-4" />
                  <p className="text-gray-700 font-medium">Upload Study Material (PDF / PPT)</p>
                  <p className="text-sm text-gray-400 mt-1">Drag and drop or click to browse</p>
                </div>
                <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Upload Material</button>
              </form>
            )}

            {activeTab === 'assignments' && (
              <form onSubmit={(e) => handleSubmit(e, 'assignments')} className="space-y-4">
                <input name="title" type="text" placeholder="Assignment Title" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" required />
                <input name="subject" type="text" placeholder="Subject" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" required />
                <textarea name="description" placeholder="Description" rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none resize-none transition" required />
                <input name="dueDate" type="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" required />
                <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Create Assignment</button>
              </form>
            )}

            {activeTab === 'courses' && (
              <form onSubmit={(e) => handleSubmit(e, 'courses')} className="space-y-4">
                <input name="title" type="text" placeholder="Course Title" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                <textarea name="description" placeholder="Course Description" required rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none resize-none transition" />
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-black hover:bg-gray-50 cursor-pointer transition relative">
                    <input name="photo" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" />
                    <FaCloudUploadAlt className="mx-auto text-3xl text-gray-400 mb-2" />
                    <p className="text-gray-700 font-medium text-sm">Upload Course Photo</p>
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-black hover:bg-gray-50 cursor-pointer transition relative">
                    <input name="material" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".pdf,.doc,.docx" />
                    <FaCloudUploadAlt className="mx-auto text-3xl text-gray-400 mb-2" />
                    <p className="text-gray-700 font-medium text-sm">Upload Course Material</p>
                  </div>
                </div>
                
                <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition w-full">Add Course</button>
              </form>
            )}

            {activeTab === 'staff' && (
              <form onSubmit={(e) => handleSubmit(e, 'staff')} className="space-y-4">
                <input name="name" type="text" placeholder="Staff Name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                <input name="designation" type="text" placeholder="Designation / Role" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                <textarea name="description" placeholder="Staff Description" required rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none resize-none transition" />
                
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-black hover:bg-gray-50 cursor-pointer transition relative">
                  <input name="photo" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" />
                  <FaCloudUploadAlt className="mx-auto text-3xl text-gray-400 mb-2" />
                  <p className="text-gray-700 font-medium">Upload Staff Photo</p>
                </div>
                
                <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Add Staff Member</button>
              </form>
            )}

            {activeTab === 'alumni' && (
              <form onSubmit={(e) => handleSubmit(e, 'alumni')} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input name="name" type="text" placeholder="Alumni Name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                  <input name="batch" type="text" placeholder="Batch Year" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input name="company" type="text" placeholder="Company" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                  <input name="role" type="text" placeholder="Role / Job Title" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                </div>
                <input name="linkedinUrl" type="url" placeholder="LinkedIn Profile URL (Optional)" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                <textarea name="description" placeholder="Alumni Description / Review" required rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none resize-none transition" />
                
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-black hover:bg-gray-50 cursor-pointer transition relative">
                  <input name="photo" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" />
                  <FaCloudUploadAlt className="mx-auto text-3xl text-gray-400 mb-2" />
                  <p className="text-gray-700 font-medium">Upload Alumni Photo</p>
                </div>
                
                <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Add Alumni</button>
              </form>
            )}

            {activeTab === 'achievements' && (
              <form onSubmit={(e) => handleSubmit(e, 'achievements')} className="space-y-4">
                <input name="studentName" type="text" placeholder="Student Name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                <input name="title" type="text" placeholder="Achievement / Award Title" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                <input name="event" type="text" placeholder="Event Name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none transition" />
                <textarea name="details" placeholder="Achievement Details" required rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black outline-none resize-none transition" />
                
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-black hover:bg-gray-50 cursor-pointer transition relative">
                  <input name="photo" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" />
                  <FaCloudUploadAlt className="mx-auto text-3xl text-gray-400 mb-2" />
                  <p className="text-gray-700 font-medium">Upload Achievement Photo</p>
                </div>
                
                <button type="submit" className="px-6 py-3 bg-black text-white rounded-xl font-medium shadow hover:bg-gray-800 transition">Add Achievement</button>
              </form>
            )}
            {/* Generic List View for Deletion */}
            {activeTab !== 'notices' && (
              <div className="pt-10 mt-10 border-t border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Manage Existing Records</h3>
                {listData.length === 0 ? (
                  <p className="text-gray-500 text-sm">No records found.</p>
                ) : (
                  <div className="grid grid-cols-1 gap-3">
                    {listData.map(item => (
                      <div key={item._id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {item.name || item.title || item.studentName || (item.student && `Reg No: ${item.student.registerNumber}`)}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {item.email || item.designation || (item.examType && `${item.subject} - ${item.examType}`) || item.subject || item.company || (item.student && `Subject: ${item.subject}, Month: ${item.month}`) || 'Record Item'}
                          </p>
                        </div>
                        <button 
                          onClick={() => handleDelete(activeTab, item._id)} 
                          className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-100 transition shadow-sm"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
