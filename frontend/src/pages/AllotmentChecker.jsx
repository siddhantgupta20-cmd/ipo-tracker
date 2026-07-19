import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ipoService } from '../services/api';

const AllotmentChecker = () => {
  const [formData, setFormData] = useState({ panNumber: '', ipoId: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ipos, setIpos] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchIPOs = async () => {
      try {
        const response = await ipoService.getAll();
        setIpos(response.data);
      } catch (err) {
        console.error("Failed to fetch IPOs", err);
        // Fallback to mock data if backend isn't running
        setIpos([
          { _id: 'mock1', name: 'TechNova Solutions Ltd (Mock)' },
          { _id: 'mock2', name: 'GreenEnergy Power (Mock)' }
        ]);
      }
    };
    fetchIPOs();
  }, []);

  const handleCheck = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    
    try {
      const res = await ipoService.checkAllotment(formData.ipoId, formData.panNumber);
      setResult(res.data);
    } catch (err) {
      // For demo purposes, if API fails, fallback to mock response
      console.error(err);
      if (err.response?.data?.message) {
         setError(err.response.data.message);
      } else {
         setError('Failed to reach backend. Ensure it is running and seeded.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-2xl p-8"
      >
        <h1 className="text-3xl font-bold mb-6 text-center">Check Allotment Status</h1>
        
        {error && (
            <div className="bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 p-4 rounded-xl mb-6 border border-orange-200 dark:border-orange-800 flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <p>{error}</p>
            </div>
        )}

        <form onSubmit={handleCheck} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select IPO</label>
            <select 
              required
              className="input-field"
              value={formData.ipoId}
              onChange={(e) => setFormData({...formData, ipoId: e.target.value})}
            >
              <option value="">-- Select an IPO --</option>
              {ipos.map(ipo => (
                <option key={ipo._id} value={ipo._id}>{ipo.ipoName || ipo.companyName}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">PAN Number</label>
            <input 
              required
              type="text" 
              maxLength="10"
              placeholder="ABCDE1234F"
              className="input-field uppercase"
              value={formData.panNumber}
              onChange={(e) => setFormData({...formData, panNumber: e.target.value.toUpperCase()})}
            />
          </div>
          
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? 'Checking...' : 'Check Allotment'}
          </button>
        </form>

        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`mt-8 p-6 rounded-xl border ${result.isAllotted ? 'bg-green-50 border-green-200 dark:bg-green-900/20' : 'bg-red-50 border-red-200 dark:bg-red-900/20'}`}
          >
            <h3 className={`text-xl font-bold ${result.isAllotted ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
              {result.isAllotted ? 'Congratulations! Allotted' : 'Not Allotted'}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Company</p>
                <p className="font-semibold">{result.companyName}</p>
              </div>
              <div>
                <p className="text-gray-500">Shares Allotted</p>
                <p className="font-semibold">{result.sharesAllotted}</p>
              </div>
              <div>
                <p className="text-gray-500">PAN Number</p>
                <p className="font-semibold">{result.panNumber}</p>
              </div>
              <div>
                <p className="text-gray-500">Status</p>
                <p className="font-semibold">{result.status}</p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AllotmentChecker;
