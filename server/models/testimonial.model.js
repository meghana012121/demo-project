import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    avatar: { type: String },
    quote: { type: String, required: true },
    rating: { type: Number, default: 5 },
    featured: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
