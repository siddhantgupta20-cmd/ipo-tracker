import { useState } from 'react';
import { motion } from 'framer-motion';

const mockCalendar = [
    { date: '18 Jul 2026', type: 'Listing', company: 'TechNova Solutions Ltd', exchange: 'NSE, BSE' },
    { date: '20 Jul 2026', type: 'Allotment', company: 'GreenEnergy Power', exchange: 'NSE, BSE' },
    { date: '25 Jul 2026', type: 'Closing', company: 'NextGen AI Systems', exchange: 'SME' },
];

const Calendar = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8">IPO Calendar</h1>
            
            <div className="space-y-4">
                {mockCalendar.map((event, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-panel p-6 rounded-2xl flex items-center justify-between"
                    >
                        <div className="flex items-center gap-6">
                            <div className="text-center w-24">
                                <p className="text-xs text-gray-500 uppercase tracking-widest">{event.date.split(' ')[1]}</p>
                                <p className="text-3xl font-bold text-primary-600">{event.date.split(' ')[0]}</p>
                            </div>
                            <div className="h-12 w-px bg-gray-200 dark:bg-dark-border"></div>
                            <div>
                                <h3 className="text-lg font-bold">{event.company}</h3>
                                <p className="text-sm text-gray-500">{event.exchange}</p>
                            </div>
                        </div>
                        
                        <div className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                            event.type === 'Listing' ? 'bg-purple-100 text-purple-700' :
                            event.type === 'Allotment' ? 'bg-blue-100 text-blue-700' :
                            'bg-orange-100 text-orange-700'
                        }`}>
                            {event.type}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Calendar;
