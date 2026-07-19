import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import AllotmentChecker from './pages/AllotmentChecker';
import IPOList from './pages/IPOList';
import IPODetails from './pages/IPODetails';
import Calendar from './pages/Calendar';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-dark-bg transition-colors duration-300">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ipos" element={<IPOList />} />
            <Route path="/ipo/:id" element={<IPODetails />} />
            <Route path="/allotment" element={<AllotmentChecker />} />
            <Route path="/calendar" element={<Calendar />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
