import { Blog } from '../models/blog.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { optimizeImage, deleteFile } from '../utils/upload.js';

export const getBlogs = async (req, res, next) => {
  try {
    const { tag, featured, limit = 20, page = 1, search } = req.query;
    const filter = { published: true };
    if (tag) filter.tags = tag;
    if (featured === 'true') filter.featured = true;
    if (search) filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
      { tags: { $regex: search, $options: 'i' } },
    ];
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [blogs, total] = await Promise.all([
      Blog.find(filter).sort({ publishedAt: -1, createdAt: -1 }).skip(skip).limit(parseInt(limit)).select('-content'),
      Blog.countDocuments(filter),
    ]);
    return res.status(200).json(new ApiResponse(200, blogs, 'Blogs retrieved', {
      total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)),
    }));
  } catch (err) { next(err); }
};

export const getBlogBySlug = async (req, res, next) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug, published: true },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!blog) throw new ApiError(404, 'Blog post not found');
    return res.status(200).json(new ApiResponse(200, blog, 'Blog retrieved'));
  } catch (err) { next(err); }
};

export const createBlog = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.tags === 'string') data.tags = JSON.parse(data.tags);
    if (data.published === 'true' || data.published === true) data.publishedAt = new Date();
    if (req.file) {
      const optimized = await optimizeImage(req.file.path);
      data.coverImage = { ...optimized, alt: data.title };
    }
    const existing = await Blog.findOne({ slug: data.slug });
    if (existing) throw new ApiError(409, `A blog with slug '${data.slug}' already exists`);
    const blog = await Blog.create(data);
    return res.status(201).json(new ApiResponse(201, blog, 'Blog created'));
  } catch (err) { next(err); }
};

export const updateBlog = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.tags === 'string') data.tags = JSON.parse(data.tags);
    if ((data.published === 'true' || data.published === true)) {
      const existing = await Blog.findById(req.params.id);
      if (!existing?.publishedAt) data.publishedAt = new Date();
    }
    if (req.file) {
      const existing = await Blog.findById(req.params.id);
      if (existing?.coverImage?.url) deleteFile(existing.coverImage.url);
      const optimized = await optimizeImage(req.file.path);
      data.coverImage = { ...optimized, alt: data.title || existing?.title };
    }
    const blog = await Blog.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!blog) throw new ApiError(404, 'Blog not found');
    return res.status(200).json(new ApiResponse(200, blog, 'Blog updated'));
  } catch (err) { next(err); }
};

export const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) throw new ApiError(404, 'Blog not found');
    if (blog?.coverImage?.url) deleteFile(blog.coverImage.url);
    return res.status(200).json(new ApiResponse(200, null, 'Blog deleted'));
  } catch (err) { next(err); }
};
