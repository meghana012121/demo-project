import mongoose from 'mongoose';
import { imageSchema } from './image.schema.js';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String },
    features: [{ type: String }],
    technologies: [{ type: String }],
    deliverables: [{ type: String }],
    timeline: { type: String },
    startingPrice: { type: String },
    featured: { type: Boolean, default: false },
    available: { type: Boolean, default: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Service = mongoose.model('Service', serviceSchema);
