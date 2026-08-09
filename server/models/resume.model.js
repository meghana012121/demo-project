import mongoose from 'mongoose';
import { imageSchema } from './image.schema.js';

const resumeSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    version: { type: String, required: true },
    file: { type: imageSchema },
    active: { type: Boolean, default: true },
    downloadCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Resume = mongoose.model('Resume', resumeSchema);
