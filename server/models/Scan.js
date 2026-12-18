import mongoose from 'mongoose';

const finding = new mongoose.Schema({
  line: Number,
  type: { type: String },
  severity: String,
  fix: String,
  preview: String,
  status: { type: String, enum: ['open', 'fixed', 'false positive'], default: 'open' },
});

const scan = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  findings: [finding],
}, { timestamps: true });

export default mongoose.model('Scan', scan);
