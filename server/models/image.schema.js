import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  url: { type: String },
  alt: { type: String, default: '' },
  publicId: { type: String },
  width: { type: Number },
  height: { type: Number },
  format: { type: String },
  sizeBytes: { type: Number },
  blurDataUrl: { type: String },
});

export { imageSchema };
