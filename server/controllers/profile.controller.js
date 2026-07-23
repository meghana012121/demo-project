import { Profile } from '../models/profile.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';

export const getProfile = async (req, res, next) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = {
        name: 'Developer',
        tagline: 'Computer Science Student & Full-Stack Developer',
        bio: 'Building high-performance web applications with modern technology.',
        available: true,
        openToWork: true,
        lookingFor: ['Software Engineering Internship', 'Entry-Level Full-Stack Role'],
      };
    }
    return res.status(200).json(new ApiResponse(200, profile, 'Profile retrieved'));
  } catch (err) { next(err); }
};

export const upsertProfile = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.lookingFor === 'string') data.lookingFor = JSON.parse(data.lookingFor);
    const profile = await Profile.findOneAndUpdate({}, data, { new: true, upsert: true, runValidators: true });
    return res.status(200).json(new ApiResponse(200, profile, 'Profile updated'));
  } catch (err) { next(err); }
};
