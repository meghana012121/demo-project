import express from 'express';
import { getEducations, createEducation, updateEducation, deleteEducation } from '../controllers/education.controller.js';
import { upload } from '../utils/upload.js';
import { validate } from '../middlewares/validate.middleware.js';
import { educationValidators } from '../utils/validators.js';

const router = express.Router();

router.get('/', getEducations);
router.post('/', upload.single('logo'), educationValidators.create, validate, createEducation);
router.put('/:id', upload.single('logo'), educationValidators.create, validate, updateEducation);
router.delete('/:id', deleteEducation);

export default router;
