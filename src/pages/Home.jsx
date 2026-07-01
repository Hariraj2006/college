import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCalendarAlt, FaTrophy, FaChevronRight } from 'react-icons/fa';

const news = [
  {
    id: 1,
    tag: 'ACADEMIC',
    date: 'November 12, 2023',
    title: 'Semester Registration Starts',
    desc: 'Students must register for the upcoming semester. Visit the student portal to complete your course registration before the deadline.',
  },
  {
    id: 2,
    tag: 'RESEARCH',
    date: 'November 8, 2023',
    title: 'AI Research Grant Awarded',
    desc: 'The CSE department has been awarded a prestigious AI research grant from AICTE. The project focuses on next-gen NLP models.',
  },
  {
    id: 3,
    tag: 'ALUMNI',
    date: 'November 5, 2023',
    title: 'Join Alumni Network',
    desc: 'Connect with our global community of graduates and fellow researchers through the official alumni platform.',
    highlight: true,
  },
];

const achievements = [
  { id: 1, name: 'Anish Kumar', award: 'Best Project Award – AI Track', initial: 'A' },
  { id: 2, name: 'Priya Sharma', award: 'National Coding Champion', initial: 'P' },
  { id: 3, name: 'Rahul Jain', award: 'Best Intern – Microsoft 2023', initial: 'R' },
];

const events = [
  {
    id: 1,
    date: 'Nov 18, 2023',
    tag: 'WORKSHOP',
    title: 'Cloud Computing Workshop',
    desc: 'Hands-on session on AWS and cloud deployment for final year students.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80',
  },
  {
    id: 2,
    date: 'Nov 22, 2023',
    tag: 'SEMINAR',
    title: 'Future of Web3 Seminar',
    desc: 'Industry experts talk on blockchain, decentralized apps, and the future of the internet.',
    img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80',
  },
  {
    id: 3,
    date: 'Nov 25, 2023',
    tag: 'COMPETITION',
    title: '24-Hour Code Blitz',
    desc: "The college's annual coding competition is back! Cash prizes and internship opportunities await.",
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=80',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* ── HERO ── */}
      <section
        className="relative h-[88vh] flex items-center justify-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <motion.div
          className="relative z-10 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="text-gray-300 text-sm font-semibold uppercase tracking-widest mb-3">
            BSc Cognitive Innoverse
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight drop-shadow-xl">
            Welcome to<br />Department Portal
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-xl mx-auto">
            Centre Education Management System
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-black font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
          >
            GET STARTED <FaArrowRight />
          </Link>
        </motion.div>
      </section>

      {/* ── LATEST NEWS + ACHIEVEMENTS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Latest News */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-black rounded-full inline-block" />
              LATEST NEWS
            </h2>
            <Link to="#" className="text-gray-500 text-sm hover:text-black flex items-center gap-1 transition">
              VIEW ALL NEWS <FaChevronRight size={12} />
            </Link>
          </div>

          <div className="space-y-4">
            {news.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-xl p-5 border transition-all duration-300 hover:shadow-md ${
                  item.highlight
                    ? 'bg-gray-900 text-white border-gray-700'
                    : 'bg-white border-gray-200 hover:border-black'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                    item.highlight ? 'bg-white text-black' : 'bg-black text-white'
                  }`}>
                    {item.tag}
                  </span>
                  <span className={`text-xs ${item.highlight ? 'text-gray-400' : 'text-gray-400'}`}>
                    {item.date}
                  </span>
                </div>
                <h3 className={`font-bold text-base mb-1 ${item.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed ${item.highlight ? 'text-gray-300' : 'text-gray-500'}`}>
                  {item.desc}
                </p>
                <Link
                  to="#"
                  className={`inline-flex items-center gap-1 text-sm mt-3 transition ${
                    item.highlight ? 'text-gray-300 hover:text-white' : 'text-gray-500 hover:text-black'
                  }`}
                >
                  EXPLORE PORTAL <FaArrowRight size={10} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Student Achievements */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gray-50 border border-gray-200 rounded-xl p-6 h-fit"
        >
          <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-1">
            <FaTrophy className="text-yellow-500" /> STUDENT ACHIEVEMENTS
          </h2>
          <p className="text-xs text-gray-400 mb-5">Recognizing our brightest minds</p>

          <div className="space-y-4">
            {achievements.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-white border border-gray-200 hover:border-black hover:shadow-sm transition"
              >
                <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {a.initial}
                </div>
                <div>
                  <p className="text-gray-900 text-sm font-semibold">{a.name}</p>
                  <p className="text-gray-400 text-xs">{a.award}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Link
            to="#"
            className="mt-6 block text-center text-xs text-gray-700 border border-gray-300 hover:bg-black hover:text-white hover:border-black rounded-lg py-2 transition"
          >
            VIEW ALL GALLERY
          </Link>
        </motion.div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-1 h-6 bg-black rounded-full inline-block" />
              UPCOMING EVENTS
            </h2>
            <Link to="#" className="text-gray-500 text-sm hover:text-black flex items-center gap-1 transition">
              VIEW CALENDAR <FaCalendarAlt size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((ev, i) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-black hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={ev.img}
                    alt={ev.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-3 left-3 text-xs font-bold bg-black text-white px-2 py-0.5 rounded">
                    {ev.tag}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                    <FaCalendarAlt size={10} /> {ev.date}
                  </p>
                  <h3 className="font-bold text-gray-900 text-sm mb-2">{ev.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-3">{ev.desc}</p>
                  <Link
                    to="#"
                    className="text-gray-500 text-xs hover:text-black flex items-center gap-1 transition font-medium"
                  >
                    READ MORE <FaChevronRight size={10} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
