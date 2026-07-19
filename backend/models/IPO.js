import mongoose from 'mongoose';

const ipoSchema = new mongoose.Schema({
    logo: { type: String, default: '' },
    companyName: { type: String, required: true },
    ipoName: { type: String, required: true },
    priceBand: { type: String, required: true },
    lotSize: { type: Number, required: true },
    issueSize: { type: String, required: true }, // e.g., 'Rs 500 Cr'
    registrar: { type: String, required: true },
    sector: { type: String, required: true },
    subscriptionStatus: { type: String, default: 'Pending' },
    listingDate: { type: Date },
    allotmentDate: { type: Date },
    closeDate: { type: Date },
    exchange: { type: String, enum: ['BSE', 'NSE', 'BSE, NSE'], default: 'BSE, NSE' },
    type: { type: String, enum: ['Mainboard', 'SME'], required: true },
    status: { type: String, enum: ['Upcoming', 'Open', 'Closed', 'Listed'], default: 'Upcoming' },
    
    // Details
    companyOverview: { type: String },
    businessModel: { type: String },
    financialHighlights: { type: String },
    objectivesOfIssue: { type: String },
    pros: [{ type: String }],
    risks: [{ type: String }],
    faqs: [{ question: String, answer: String }]
}, { timestamps: true });

export default mongoose.model('IPO', ipoSchema);
