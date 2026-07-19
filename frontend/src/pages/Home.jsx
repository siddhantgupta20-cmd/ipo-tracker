import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiSearch, FiCalendar, FiTrendingUp } from 'react-icons/fi';
import { ipoService } from '../services/api';

const IPOCard = ({ ipo }) => (
    <Link to={`/ipo/${ipo._id}`} className="block">
        <motion.div 
            whileHover={{ y: -5 }}
            className="glass-panel p-6 rounded-2xl h-full flex flex-col justify-between"
        >
            <div>
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-lg leading-tight text-gray-900 dark:text-white">{ipo.companyName}</h3>
                    <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded font-semibold text-gray-600 dark:text-gray-300">
                        {ipo.type}
                    </span>
                </div>
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm mb-4 text-gray-600 dark:text-gray-400">
                    <div>
                        <p className="text-xs text-gray-400">Price Band</p>
                        <p className="font-medium">{ipo.priceBand}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400">Lot Size</p>
                        <p className="font-medium">{ipo.lotSize}</p>
                    </div>
                </div>
            </div>
            <div className="text-primary-600 dark:text-primary-400 text-sm font-semibold mt-2 flex items-center gap-1">
                View Details <FiArrowRight size={14} />
            </div>
        </motion.div>
    </Link>
);

const Home = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [openIPOs, setOpenIPOs] = useState([]);
    const [upcomingIPOs, setUpcomingIPOs] = useState([]);
    const [listedIPOs, setListedIPOs] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [openRes, upcRes, listRes] = await Promise.all([
                    ipoService.getOpen(),
                    ipoService.getUpcoming(),
                    ipoService.getListed()
                ]);
                setOpenIPOs(openRes.data.slice(0, 3));
                setUpcomingIPOs(upcRes.data.slice(0, 3));
                setListedIPOs(listRes.data.slice(0, 3));
            } catch (err) {
                console.error("Failed to fetch homepage data", err);
            }
        };
        fetchData();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        // Just redirect to IPO list with search param or navigate
        navigate('/ipos');
    };
    return (
        <div className="py-12 space-y-24 relative overflow-hidden">
            {/* Background Decorative Logos */}
            <div className="absolute top-20 left-10 opacity-[0.03] dark:opacity-[0.05] pointer-events-none w-64 h-64 grayscale">
                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/b/b5/National_Stock_Exchange_of_India_logo.svg/1200px-National_Stock_Exchange_of_India_logo.svg.png" alt="NSE Background" className="w-full h-full object-contain" />
            </div>
            <div className="absolute top-40 right-10 opacity-[0.03] dark:opacity-[0.05] pointer-events-none w-72 h-72 grayscale">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/BSE_Sensex_logo.svg/1200px-BSE_Sensex_logo.svg.png" alt="BSE Background" className="w-full h-full object-contain" />
            </div>
            <div className="absolute top-96 left-1/2 -translate-x-1/2 opacity-[0.02] dark:opacity-[0.04] pointer-events-none w-96 h-96 grayscale">
                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/2/25/Securities_and_Exchange_Board_of_India_Logo.svg/1200px-Securities_and_Exchange_Board_of_India_Logo.svg.png" alt="SEBI Background" className="w-full h-full object-contain" />
            </div>

            {/* Hero Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
                        Track IPOs with <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-emerald-500">
                            Absolute Precision
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        The definitive platform to discover live IPOs, check allotment status, and analyze market trends in real-time.
                    </p>
                    <div className="pt-8 flex flex-wrap justify-center gap-4">
                        <Link to="/allotment" className="btn-primary text-lg py-3 px-8">
                            Check Allotment <FiArrowRight />
                        </Link>
                        <Link to="/calendar" className="py-3 px-8 rounded-xl font-medium border border-gray-200 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-card transition-colors flex items-center gap-2">
                            <FiCalendar /> View Calendar
                        </Link>
                    </div>
                </motion.div>

                {/* Search Bar */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-16 glass-panel rounded-full p-2 max-w-3xl mx-auto shadow-2xl flex border-gray-200 dark:border-dark-border bg-white/80 dark:bg-dark-card/80 backdrop-blur-xl"
                >
                    <form onSubmit={handleSearch} className="flex w-full">
                        <div className="pl-6 flex items-center pointer-events-none text-gray-400">
                            <FiSearch size={20} />
                        </div>
                        <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by Company, Registrar, or Sector..." 
                            className="w-full bg-transparent border-none focus:ring-0 px-4 text-gray-900 dark:text-gray-100 placeholder-gray-400 outline-none" 
                        />
                        <button type="submit" className="bg-gray-900 dark:bg-primary-600 text-white font-medium py-3 px-8 rounded-full hover:bg-gray-800 dark:hover:bg-primary-700 transition-colors">
                            Search
                        </button>
                    </form>
                </motion.div>
            </section>

            {/* Content Sections */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                
                {/* Open IPOs */}
                {openIPOs.length > 0 && (
                    <div>
                        <div className="flex justify-between items-end mb-6">
                            <h2 className="text-3xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
                                Open for Bidding
                            </h2>
                            <Link to="/ipos" className="text-primary-600 hover:text-primary-700 font-medium">View All</Link>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {openIPOs.map(ipo => <IPOCard key={ipo._id} ipo={ipo} />)}
                        </div>
                    </div>
                )}

                {/* Upcoming IPOs */}
                {upcomingIPOs.length > 0 && (
                    <div>
                        <div className="flex justify-between items-end mb-6">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Upcoming IPOs</h2>
                            <Link to="/ipos" className="text-primary-600 hover:text-primary-700 font-medium">View All</Link>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {upcomingIPOs.map(ipo => <IPOCard key={ipo._id} ipo={ipo} />)}
                        </div>
                    </div>
                )}

                {/* Listed IPOs */}
                {listedIPOs.length > 0 && (
                    <div>
                        <div className="flex justify-between items-end mb-6">
                            <h2 className="text-3xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                                <FiTrendingUp className="text-blue-500" />
                                Recently Listed
                            </h2>
                            <Link to="/ipos" className="text-primary-600 hover:text-primary-700 font-medium">View All</Link>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {listedIPOs.map(ipo => <IPOCard key={ipo._id} ipo={ipo} />)}
                        </div>
                    </div>
                )}

            </section>
        </div>
    );
};

export default Home;
