import express from 'express';
import { getProjects, getProjectBySlug, createProject, updateProject, deleteProject, likeProject } from '../controllers/project.controller.js';
import { upload } from '../utils/upload.js';
import { validate } from '../middlewares/validate.middleware.js';
import { projectValidators } from '../utils/validators.js';

const router = express.Router();

router.get('/', getProjects);
router.post('/', upload.single('thumbnail'), projectValidators.create, validate, createProject);
router.get('/:slug', getProjectBySlug);
router.put('/:id', upload.single('thumbnail'), projectValidators.update, validate, updateProject);
router.delete('/:id', deleteProject);
router.post('/:slug/like', likeProject);

export default router;
