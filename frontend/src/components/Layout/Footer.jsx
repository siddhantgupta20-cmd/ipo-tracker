import { FiTrendingUp, FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          <FiTrendingUp className="text-primary-600 dark:text-primary-500" /> IPO Tracker
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400 font-medium">
          <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
          <Link to="/ipos" className="hover:text-primary-600 transition-colors">All IPOs</Link>
          <Link to="/allotment" className="hover:text-primary-600 transition-colors">Check Allotment</Link>
          <Link to="/calendar" className="hover:text-primary-600 transition-colors">Calendar</Link>
        </div>

        <div className="text-sm text-gray-500 flex items-center gap-2">
          Made with <FiHeart className="text-red-500 fill-red-500" /> by 
          <span className="font-bold text-gray-900 dark:text-white">SIDDHANT GUPTA</span>
        </div>

      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-center text-xs text-gray-400 dark:text-gray-600">
        &copy; {new Date().getFullYear()} IPO Tracker. Licensed under SIDDHANT GUPTA.
      </div>
    </footer>
  );
};

export default Footer;
