import mongoose from 'mongoose';
import { imageSchema } from './image.schema.js';

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['Hackathon', 'Competition', 'Award', 'Recognition', 'Scholarship', 'Other'],
      default: 'Other',
    },
    rank: { type: String },
    organization: { type: String },
    date: { type: String, required: true },
    prize: { type: String },
    image: { type: imageSchema },
    links: [{ label: String, url: String }],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Achievement = mongoose.model('Achievement', achievementSchema);
