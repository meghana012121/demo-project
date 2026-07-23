import express from 'express';
import { getBlogs, getBlogBySlug, createBlog, updateBlog, deleteBlog } from '../controllers/blog.controller.js';
import { upload } from '../utils/upload.js';
import { validate } from '../middlewares/validate.middleware.js';
import { blogValidators } from '../utils/validators.js';

const router = express.Router();

router.get('/', getBlogs);
router.get('/:slug', getBlogBySlug);
router.post('/', upload.single('coverImage'), blogValidators.create, validate, createBlog);
router.put('/:id', upload.single('coverImage'), blogValidators.create, validate, updateBlog);
router.delete('/:id', deleteBlog);

export default router;
