import { Skill } from '../models/skill.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';

export const getSkills = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.featured === 'true') filter.featured = true;

    const skills = await Skill.find(filter).sort({ order: 1, name: 1 });
    return res.status(200).json(new ApiResponse(200, skills, 'Tech stack skills retrieved successfully'));
  } catch (error) {
    next(error);
  }
};

export const createSkill = async (req, res, next) => {
  try {
    const skill = await Skill.create(req.body);
    return res.status(201).json(new ApiResponse(201, skill, 'Skill created successfully'));
  } catch (error) {
    next(error);
  }
};

export const updateSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!skill) throw new ApiError(404, 'Skill not found');
    return res.status(200).json(new ApiResponse(200, skill, 'Skill updated successfully'));
  } catch (error) {
    next(error);
  }
};

export const deleteSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) throw new ApiError(404, 'Skill not found');
    return res.status(200).json(new ApiResponse(200, null, 'Skill deleted successfully'));
  } catch (error) {
    next(error);
  }
};
