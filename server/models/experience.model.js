import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String },
    type: {
      type: String,
      enum: ['Full-time', 'Contract', 'Lead Architect', 'Freelance', 'Open Source'],
      default: 'Full-time',
    },
    startDate: { type: String, required: true },
    endDate: { type: String, default: 'Present' },
    isCurrent: { type: Boolean, default: false },
    highlights: [{ type: String, required: true }],
    skillsUsed: [{ type: String }],
    companyLogo: { type: String },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Experience = mongoose.model('Experience', experienceSchema);
