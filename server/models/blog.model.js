import mongoose from 'mongoose';
import { imageSchema } from './image.schema.js';

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: imageSchema },
    tags: [{ type: String, index: true }],
    category: { type: String, default: 'Engineering' },
    readTime: { type: Number, default: 5 },
    published: { type: Boolean, default: false, index: true },
    publishedAt: { type: Date },
    views: { type: Number, default: 0 },
    externalUrl: { type: String },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

blogSchema.index({ published: 1, publishedAt: -1 });
blogSchema.index({ tags: 1 });

export const Blog = mongoose.model('Blog', blogSchema);
