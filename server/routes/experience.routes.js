import express from 'express';
import { getExperiences, createExperience, updateExperience, deleteExperience } from '../controllers/experience.controller.js';
import { upload } from '../utils/upload.js';
import { validate } from '../middlewares/validate.middleware.js';
import { experienceValidators } from '../utils/validators.js';

const router = express.Router();

router.get('/', getExperiences);
router.post('/', upload.single('companyLogo'), experienceValidators.create, validate, createExperience);
router.put('/:id', upload.single('companyLogo'), experienceValidators.create, validate, updateExperience);
router.delete('/:id', deleteExperience);

export default router;
