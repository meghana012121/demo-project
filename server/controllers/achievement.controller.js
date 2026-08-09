import { Achievement } from '../models/achievement.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { optimizeImage, deleteFile } from '../utils/upload.js';

export const getAchievements = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.featured === 'true') filter.featured = true;
    const achievements = await Achievement.find(filter).sort({ order: 1, createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, achievements, 'Achievements retrieved'));
  } catch (err) { next(err); }
};

export const createAchievement = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.links === 'string') data.links = JSON.parse(data.links);
    if (req.file) {
      const optimized = await optimizeImage(req.file.path);
      data.image = { ...optimized, alt: data.title };
    }
    const achievement = await Achievement.create(data);
    return res.status(201).json(new ApiResponse(201, achievement, 'Achievement created'));
  } catch (err) { next(err); }
};

export const updateAchievement = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.links === 'string') data.links = JSON.parse(data.links);
    if (req.file) {
      const existing = await Achievement.findById(req.params.id);
      if (existing?.image?.url) deleteFile(existing.image.url);
      const optimized = await optimizeImage(req.file.path);
      data.image = { ...optimized, alt: data.title || existing?.title };
    }
    const achievement = await Achievement.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!achievement) throw new ApiError(404, 'Achievement not found');
    return res.status(200).json(new ApiResponse(200, achievement, 'Achievement updated'));
  } catch (err) { next(err); }
};

export const deleteAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.findByIdAndDelete(req.params.id);
    if (!achievement) throw new ApiError(404, 'Achievement not found');
    if (achievement?.image?.url) deleteFile(achievement.image.url);
    return res.status(200).json(new ApiResponse(200, null, 'Achievement deleted'));
  } catch (err) { next(err); }
};
