import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ipoService } from '../services/api';

const IPOList = () => {
  const [ipos, setIpos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchIPOs = async () => {
      try {
        const response = await ipoService.getAll();
        setIpos(response.data);
      } catch (error) {
        console.error('Error fetching IPOs:', error);
        // Fallback mock data
        setIpos([
          { _id: '1', companyName: 'TechNova Solutions Ltd', ipoName: 'TechNova IPO', priceBand: '₹450 - ₹475', lotSize: 30, status: 'Open', type: 'Mainboard', issueSize: '₹1,200 Cr' },
          { _id: '2', companyName: 'GreenEnergy Power', ipoName: 'GreenEnergy IPO', priceBand: '₹120 - ₹135', lotSize: 100, status: 'Upcoming', type: 'Mainboard', issueSize: '₹800 Cr' },
          { _id: '3', companyName: 'CloudNet Inc', ipoName: 'CloudNet IPO', priceBand: '₹50 - ₹55', lotSize: 2000, status: 'Closed', type: 'SME', issueSize: '₹45 Cr' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchIPOs();
  }, []);

  const filteredIPOs = filter === 'All' ? ipos : ipos.filter(ipo => ipo.status === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-end mb-8">
        <div>
            <h1 className="text-3xl font-bold">IPO Listings</h1>
            <p className="text-gray-500 mt-2">Browse open, upcoming, and recently closed IPOs.</p>
        </div>
        
        <div className="flex gap-2">
            {['All', 'Open', 'Upcoming', 'Closed'].map(status => (
                <button 
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === status ? 'bg-primary-600 text-white shadow-md' : 'bg-white dark:bg-dark-card text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-border'}`}
                >
                    {status}
                </button>
            ))}
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
                <div key={i} className="glass-panel p-6 rounded-2xl h-64 animate-pulse flex flex-col justify-between">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                    <div className="space-y-3">
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    </div>
                </div>
            ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIPOs.map((ipo, i) => (
            <motion.div 
              key={ipo._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-2xl hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg leading-tight">{ipo.companyName}</h3>
                <span className={`text-xs px-2 py-1 rounded font-semibold ${
                    ipo.status === 'Open' ? 'bg-green-100 text-green-700' : 
                    ipo.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' : 
                    'bg-gray-100 text-gray-700'
                }`}>
                    {ipo.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm mb-6 flex-grow">
                <div>
                    <p className="text-gray-500 text-xs">Price Band</p>
                    <p className="font-semibold">{ipo.priceBand}</p>
                </div>
                <div>
                    <p className="text-gray-500 text-xs">Lot Size</p>
                    <p className="font-semibold">{ipo.lotSize}</p>
                </div>
                <div>
                    <p className="text-gray-500 text-xs">Issue Size</p>
                    <p className="font-semibold">{ipo.issueSize}</p>
                </div>
                <div>
                    <p className="text-gray-500 text-xs">Type</p>
                    <p className="font-semibold">{ipo.type}</p>
                </div>
              </div>

              <Link to={`/ipo/${ipo._id}`} className="block text-center w-full bg-gray-100 dark:bg-dark-border hover:bg-gray-200 dark:hover:bg-gray-700 py-2 rounded-xl text-sm font-medium transition-colors">
                View Details
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default IPOList;
