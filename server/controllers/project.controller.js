import { Project } from '../models/project.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { optimizeImage, deleteFile } from '../utils/upload.js';

// GET /api/v1/projects
export const getProjects = async (req, res, next) => {
  try {
    const { category, featured, limit = 20, page = 1, search, tag } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (featured === 'true') filter.featured = true;
    if (tag) filter.tags = tag;
    if (search) filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { tagline: { $regex: search, $options: 'i' } },
      { techStack: { $regex: search, $options: 'i' } },
    ];

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [projects, total] = await Promise.all([
      Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      Project.countDocuments(filter),
    ]);

    return res.status(200).json(new ApiResponse(200, projects, 'Projects retrieved', {
      total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)),
    }));
  } catch (err) { next(err); }
};

// GET /api/v1/projects/:slug
export const getProjectBySlug = async (req, res, next) => {
  try {
    const project = await Project.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { 'metrics.views': 1 } },
      { new: true }
    );
    if (!project) throw new ApiError(404, `Project '${req.params.slug}' not found`);
    return res.status(200).json(new ApiResponse(200, project, 'Project retrieved'));
  } catch (err) { next(err); }
};

// POST /api/v1/projects
export const createProject = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.techStack === 'string') data.techStack = JSON.parse(data.techStack);
    if (typeof data.tags === 'string') data.tags = JSON.parse(data.tags);

    if (req.file) {
      const optimized = await optimizeImage(req.file.path);
      data.thumbnail = { ...optimized, alt: data.title };
    }

    const existing = await Project.findOne({ slug: data.slug });
    if (existing) throw new ApiError(409, `A project with slug '${data.slug}' already exists`);

    const project = await Project.create(data);
    return res.status(201).json(new ApiResponse(201, project, 'Project created successfully'));
  } catch (err) { next(err); }
};

// PUT /api/v1/projects/:id
export const updateProject = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.techStack === 'string') data.techStack = JSON.parse(data.techStack);
    if (typeof data.tags === 'string') data.tags = JSON.parse(data.tags);

    if (req.file) {
      const project = await Project.findById(req.params.id);
      if (project?.thumbnail?.url) deleteFile(project.thumbnail.url);
      const optimized = await optimizeImage(req.file.path);
      data.thumbnail = { ...optimized, alt: data.title || project?.title };
    }

    const project = await Project.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!project) throw new ApiError(404, 'Project not found');
    return res.status(200).json(new ApiResponse(200, project, 'Project updated'));
  } catch (err) { next(err); }
};

// DELETE /api/v1/projects/:id
export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) throw new ApiError(404, 'Project not found');
    if (project?.thumbnail?.url) deleteFile(project.thumbnail.url);
    return res.status(200).json(new ApiResponse(200, null, 'Project deleted'));
  } catch (err) { next(err); }
};

// POST /api/v1/projects/:slug/like
export const likeProject = async (req, res, next) => {
  try {
    const project = await Project.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { 'metrics.likes': 1 } },
      { new: true }
    );
    return res.status(200).json(new ApiResponse(200, { likes: project?.metrics.likes || 1 }, 'Liked'));
  } catch (err) { next(err); }
};
