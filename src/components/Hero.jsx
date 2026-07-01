import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24 px-6 md:px-12 rounded-b-3xl shadow-xl overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold mb-6"
        >
          {t('welcome')}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl md:text-2xl font-light text-blue-100 max-w-2xl"
        >
          Innovating the future, one line of code at a time.
        </motion.p>
      </div>
      {/* Decorative bg blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-[50%] -left-[10%] w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute top-[20%] -right-[10%] w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
