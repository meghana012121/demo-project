import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['Frontend', 'Backend', 'Database & Cloud', 'DevOps & Tools', 'Architecture & Design'],
      required: true,
      index: true,
    },
    iconName: { type: String, required: true },
    proficiency: { type: Number, min: 0, max: 100, default: 90 },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Skill = mongoose.model('Skill', skillSchema);
