import { Experience } from '../models/experience.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { optimizeImage, deleteFile } from '../utils/upload.js';

export const getExperiences = async (req, res, next) => {
  try {
    const experiences = await Experience.find().sort({ order: 1, createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, experiences, 'Experience history retrieved successfully'));
  } catch (error) {
    next(error);
  }
};

export const createExperience = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.highlights === 'string') data.highlights = JSON.parse(data.highlights);
    if (typeof data.skillsUsed === 'string') data.skillsUsed = JSON.parse(data.skillsUsed);
    if (req.file) {
      const optimized = await optimizeImage(req.file.path, { maxWidth: 400 });
      data.companyLogo = { ...optimized, alt: data.company };
    }

    const experience = await Experience.create(data);
    return res.status(201).json(new ApiResponse(201, experience, 'Experience created successfully'));
  } catch (error) {
    next(error);
  }
};

export const updateExperience = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.highlights === 'string') data.highlights = JSON.parse(data.highlights);
    if (typeof data.skillsUsed === 'string') data.skillsUsed = JSON.parse(data.skillsUsed);
    if (req.file) {
      const existing = await Experience.findById(req.params.id);
      if (existing?.companyLogo?.url) deleteFile(existing.companyLogo.url);
      const optimized = await optimizeImage(req.file.path, { maxWidth: 400 });
      data.companyLogo = { ...optimized, alt: data.company || existing?.company };
    }

    const experience = await Experience.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!experience) throw new ApiError(404, 'Experience not found');
    return res.status(200).json(new ApiResponse(200, experience, 'Experience updated successfully'));
  } catch (error) {
    next(error);
  }
};

export const deleteExperience = async (req, res, next) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) throw new ApiError(404, 'Experience not found');
    if (experience?.companyLogo?.url) deleteFile(experience.companyLogo.url);
    return res.status(200).json(new ApiResponse(200, null, 'Experience deleted successfully'));
  } catch (error) {
    next(error);
  }
};
