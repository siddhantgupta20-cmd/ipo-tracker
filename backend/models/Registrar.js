import mongoose from 'mongoose';

const registrarSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    websiteUrl: { type: String },
    contactEmail: { type: String },
    contactPhone: { type: String }
}, { timestamps: true });

export default mongoose.model('Registrar', registrarSchema);
