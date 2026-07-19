import IPO from '../models/IPO.js';
import allotmentService from '../services/AllotmentService.js';

// @desc    Get all IPOs
// @route   GET /api/ipos
// @access  Public
export const getIPOs = async (req, res) => {
    try {
        const ipos = await IPO.find({});
        res.json(ipos);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get IPO details
// @route   GET /api/ipos/:id
// @access  Public
export const getIPOById = async (req, res) => {
    try {
        const ipo = await IPO.findById(req.params.id);
        if (ipo) {
            res.json(ipo);
        } else {
            res.status(404).json({ message: 'IPO not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export const getUpcomingIPOs = async (req, res) => {
    try {
        const ipos = await IPO.find({ status: 'Upcoming' });
        res.json(ipos);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export const getOpenIPOs = async (req, res) => {
    try {
        const ipos = await IPO.find({ status: 'Open' });
        res.json(ipos);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export const getListedIPOs = async (req, res) => {
    try {
        const ipos = await IPO.find({ status: 'Listed' });
        res.json(ipos);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Check Allotment
// @route   POST /api/check-allotment
// @access  Public
export const checkAllotment = async (req, res) => {
    try {
        const { ipoId, panNumber, applicationNumber } = req.body;

        if (!panNumber || !ipoId) {
            return res.status(400).json({ message: 'IPO and PAN Number are required' });
        }

        const ipo = await IPO.findById(ipoId);
        if (!ipo) {
            return res.status(404).json({ message: 'IPO not found' });
        }

        const result = await allotmentService.checkAllotment(ipo, panNumber, applicationNumber);
        
        if (result.success) {
            res.json(result.data);
        } else {
            res.status(500).json({ message: result.message });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Seed Mock IPOs (for development)
// @route   POST /api/ipos/seed
// @access  Public
export const seedIPOs = async (req, res) => {
    try {
        await IPO.deleteMany();
        
        const mockIPOs = [
            {
                companyName: 'TechNova Solutions Ltd',
                ipoName: 'TechNova IPO',
                priceBand: '₹ 450 - ₹ 475',
                lotSize: 30,
                issueSize: '₹ 1,200 Cr',
                registrar: 'Link Intime India Private Ltd',
                sector: 'Technology',
                status: 'Open',
                type: 'Mainboard'
            },
            {
                companyName: 'GreenEnergy Power',
                ipoName: 'GreenEnergy IPO',
                priceBand: '₹ 120 - ₹ 135',
                lotSize: 100,
                issueSize: '₹ 800 Cr',
                registrar: 'Kfin Technologies Ltd',
                sector: 'Energy',
                status: 'Upcoming',
                type: 'Mainboard'
            }
        ];

        const createdIPOs = await IPO.insertMany(mockIPOs);
        res.status(201).json(createdIPOs);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
