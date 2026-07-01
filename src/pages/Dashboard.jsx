import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarCheck, FaBookOpen, FaDownload, FaUserGraduate } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Dashboard() {
  const [materialCount, setMaterialCount] = useState(0);
  const [assignmentCount, setAssignmentCount] = useState(0);
  const [attendancePercentage, setAttendancePercentage] = useState('N/A');

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  
  const studentName = user?.name || 'Student';
  const registerNo = user?.registerNumber || '';
  const initials = studentName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [materialsRes, assignmentsRes, attendanceRes] = await Promise.all([
          axios.get('http://localhost:5000/api/admin/materials'),
          axios.get('http://localhost:5000/api/admin/assignments'),
          axios.get('http://localhost:5000/api/admin/attendance')
        ]);
        
        setMaterialCount(materialsRes.data.length);
        setAssignmentCount(assignmentsRes.data.length);

        if (user && user.registerNumber) {
          const studentAttendance = attendanceRes.data.filter(r => r.student?.registerNumber === user.registerNumber);
          if (studentAttendance.length > 0) {
            let totalPresent = 0;
            let totalDays = 0;
            studentAttendance.forEach(record => {
              totalPresent += (record.presentDays || 0);
              totalDays += (record.totalWorkingDays || 1);
            });
            setAttendancePercentage(`${Math.round((totalPresent / totalDays) * 100)}%`);
          } else {
            setAttendancePercentage('N/A');
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [user]);

  const stats = [
    { title: 'Current Attendance', value: attendancePercentage, icon: <FaCalendarCheck size={22} />, link: '/attendance' },
    { title: 'Pending Assignments', value: `${assignmentCount}`, icon: <FaBookOpen size={22} />, link: '/assignments' },
    { title: 'Study Materials', value: `${materialCount} New`, icon: <FaDownload size={22} />, link: '/materials' },
    { title: 'Internal Marks', value: 'View', icon: <FaUserGraduate size={22} />, link: '/marks' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back, <span className="font-medium text-gray-800">{studentName}</span> {registerNo && `(${registerNo})`}</p>
          </div>
          <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center text-white text-xl font-bold shadow tracking-wider">
            {initials}
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <Link to={stat.link} key={index}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 cursor-pointer hover:border-black hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gray-100 rounded-xl text-gray-700">{stat.icon}</div>
                </div>
                <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <div className="space-y-6">
              <div className="text-center py-10">
                <p className="text-gray-500 text-sm">No recent activity found.</p>
              </div>
            </div>
          </div>

          {/* Upcoming Schedule */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Upcoming Schedule</h2>
            <div className="space-y-4">
              <div className="text-center py-10">
                <p className="text-gray-500 text-sm">No upcoming classes scheduled.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
