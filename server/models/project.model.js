import mongoose from 'mongoose';
import { imageSchema } from './image.schema.js';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    thumbnail: { type: imageSchema },
    gallery: [imageSchema],
    techStack: [{ type: String, required: true }],
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false, index: true },
    category: {
      type: String,
      enum: ['Fullstack Web App', 'System Architecture', 'Mobile App', 'Cloud & AI', 'Open Source', 'Other'],
      default: 'Fullstack Web App',
      index: true,
    },
    status: { type: String, enum: ['completed', 'in-progress', 'archived'], default: 'completed' },
    startDate: { type: String },
    endDate: { type: String },
    order: { type: Number, default: 0, index: true },
    metrics: {
      views: { type: Number, default: 0 },
      likes: { type: Number, default: 0 },
      stars: { type: Number, default: 0 },
    },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

projectSchema.index({ featured: 1, order: 1 });
projectSchema.index({ category: 1, order: 1 });
projectSchema.index({ tags: 1 });

export const Project = mongoose.model('Project', projectSchema);
