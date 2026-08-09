import { Education } from '../models/education.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { optimizeImage, deleteFile } from '../utils/upload.js';

export const getEducations = async (req, res, next) => {
  try {
    const educations = await Education.find().sort({ order: 1, createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, educations, 'Education retrieved'));
  } catch (err) { next(err); }
};

export const createEducation = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.highlights === 'string') data.highlights = JSON.parse(data.highlights);
    if (typeof data.courses === 'string') data.courses = JSON.parse(data.courses);
    if (req.file) {
      const optimized = await optimizeImage(req.file.path, { maxWidth: 400 });
      data.logo = { ...optimized, alt: data.institution };
    }
    const education = await Education.create(data);
    return res.status(201).json(new ApiResponse(201, education, 'Education created'));
  } catch (err) { next(err); }
};

export const updateEducation = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.highlights === 'string') data.highlights = JSON.parse(data.highlights);
    if (typeof data.courses === 'string') data.courses = JSON.parse(data.courses);
    if (req.file) {
      const existing = await Education.findById(req.params.id);
      if (existing?.logo?.url) deleteFile(existing.logo.url);
      const optimized = await optimizeImage(req.file.path, { maxWidth: 400 });
      data.logo = { ...optimized, alt: data.institution || existing?.institution };
    }
    const education = await Education.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!education) throw new ApiError(404, 'Education not found');
    return res.status(200).json(new ApiResponse(200, education, 'Education updated'));
  } catch (err) { next(err); }
};

export const deleteEducation = async (req, res, next) => {
  try {
    const education = await Education.findByIdAndDelete(req.params.id);
    if (!education) throw new ApiError(404, 'Education not found');
    if (education?.logo?.url) deleteFile(education.logo.url);
    return res.status(200).json(new ApiResponse(200, null, 'Education deleted'));
  } catch (err) { next(err); }
};
