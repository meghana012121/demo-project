import mongoose from 'mongoose';
import { imageSchema } from './image.schema.js';

const certificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    issuedDate: { type: String, required: true },
    expiryDate: { type: String },
    credentialId: { type: String },
    credentialUrl: { type: String },
    badge: { type: imageSchema },
    skills: [{ type: String }],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Certification = mongoose.model('Certification', certificationSchema);
