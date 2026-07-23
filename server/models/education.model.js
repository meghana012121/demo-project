import mongoose from 'mongoose';
import { imageSchema } from './image.schema.js';

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true },
    field: { type: String, required: true },
    institution: { type: String, required: true },
    location: { type: String },
    startDate: { type: String, required: true },
    endDate: { type: String, default: 'Present' },
    isCurrent: { type: Boolean, default: false },
    gpa: { type: String },
    grade: { type: String },
    highlights: [{ type: String }],
    courses: [{ type: String }],
    logo: { type: imageSchema },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Education = mongoose.model('Education', educationSchema);
