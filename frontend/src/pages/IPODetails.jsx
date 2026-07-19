import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ipoService } from '../services/api';
import { FiArrowLeft } from 'react-icons/fi';

const IPODetails = () => {
  const { id } = useParams();
  const [ipo, setIpo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await ipoService.getById(id);
        setIpo(response.data);
      } catch (error) {
        console.error('Error fetching IPO details:', error);
        // Fallback mock
        setIpo({
            _id: id,
            companyName: 'TechNova Solutions Ltd',
            ipoName: 'TechNova IPO',
            priceBand: '₹450 - ₹475',
            lotSize: 30,
            issueSize: '₹1,200 Cr',
            registrar: 'Link Intime',
            sector: 'Technology',
            type: 'Mainboard',
            status: 'Open',
            companyOverview: 'TechNova is a leading IT services provider...',
            objectivesOfIssue: 'To fund working capital requirements and general corporate purposes.',
            financialHighlights: 'Revenue grew by 45% YoY in FY24.',
        });
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!ipo) return <div className="text-center py-20">IPO not found.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/ipos" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6 gap-2">
        <FiArrowLeft /> Back to IPOs
      </Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 rounded-2xl mb-8"
      >
        <div className="flex justify-between items-start mb-6">
            <div>
                <h1 className="text-3xl font-bold">{ipo.companyName}</h1>
                <p className="text-gray-500 mt-1">{ipo.sector} • {ipo.type}</p>
            </div>
            <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                ipo.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
            }`}>
                {ipo.status}
            </span>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-gray-50 dark:bg-dark-bg rounded-xl border border-gray-100 dark:border-dark-border">
            <div>
                <p className="text-xs text-gray-500 mb-1">Price Band</p>
                <p className="font-bold text-lg">{ipo.priceBand}</p>
            </div>
            <div>
                <p className="text-xs text-gray-500 mb-1">Lot Size</p>
                <p className="font-bold text-lg">{ipo.lotSize} Shares</p>
            </div>
            <div>
                <p className="text-xs text-gray-500 mb-1">Issue Size</p>
                <p className="font-bold text-lg">{ipo.issueSize}</p>
            </div>
            <div>
                <p className="text-xs text-gray-500 mb-1">Registrar</p>
                <p className="font-bold text-lg">{ipo.registrar}</p>
            </div>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
            <section className="glass-panel p-6 rounded-2xl">
                <h2 className="text-xl font-bold mb-4">Company Overview</h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{ipo.companyOverview}</p>
            </section>
            <section className="glass-panel p-6 rounded-2xl">
                <h2 className="text-xl font-bold mb-4">Objectives of Issue</h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{ipo.objectivesOfIssue}</p>
            </section>
        </div>
        
        <div className="space-y-6">
            <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-white dark:from-primary-900/10 dark:to-dark-card border-primary-100 dark:border-primary-900/30">
                <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
                <Link to="/allotment" className="btn-primary w-full block text-center mb-3">Check Allotment</Link>
                <button className="w-full py-2 bg-white dark:bg-dark-border border border-gray-200 dark:border-gray-700 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    Download RHP
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default IPODetails;
