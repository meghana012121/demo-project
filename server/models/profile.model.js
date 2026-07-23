import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tagline: { type: String },
    bio: { type: String },
    location: { type: String },
    email: { type: String },
    phone: { type: String },
    website: { type: String },
    github: { type: String },
    linkedin: { type: String },
    twitter: { type: String },
    leetcode: { type: String },
    codeforces: { type: String },
    codechef: { type: String },
    available: { type: Boolean, default: true },
    yearsOfExperience: { type: Number, default: 0 },
    projectsBuilt: { type: Number, default: 0 },
    openToWork: { type: Boolean, default: true },
    lookingFor: [{ type: String }],
  },
  { timestamps: true }
);

export const Profile = mongoose.model('Profile', profileSchema);
