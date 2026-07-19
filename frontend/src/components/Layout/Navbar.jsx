import { Link } from 'react-router-dom';
import { FiSearch, FiTrendingUp, FiMoon, FiSun } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial preference
    if (document.documentElement.classList.contains('dark') || 
        window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-gray-200 dark:border-dark-border bg-white/80 dark:bg-dark-bg/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tight text-primary-600 dark:text-primary-500 flex items-center gap-2">
              <motion.div animate={{ rotate: [0, -10, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}>
                <FiTrendingUp />
              </motion.div>
              IPO Tracker
            </Link>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors font-medium">Home</Link>
            <Link to="/ipos" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors font-medium">IPOs</Link>
            <Link to="/calendar" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors font-medium">Calendar</Link>
          </div>
          <div className="flex items-center space-x-4">
             <motion.button 
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.9 }}
               onClick={toggleTheme}
               className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 bg-gray-100 dark:bg-dark-border rounded-full transition-colors"
               title="Toggle Dark/Light Mode"
             >
               {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
             </motion.button>
             
             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
               <Link to="/allotment" className="btn-primary py-1.5 px-4 text-sm font-semibold shadow-primary-500/30 shadow-lg">
                  Check Status
               </Link>
             </motion.div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
