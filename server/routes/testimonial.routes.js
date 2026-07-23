import express from 'express';
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '../controllers/testimonial.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { testimonialValidators } from '../utils/validators.js';

const router = express.Router();

router.get('/', getTestimonials);
router.post('/', testimonialValidators.create, validate, createTestimonial);
router.put('/:id', testimonialValidators.create, validate, updateTestimonial);
router.delete('/:id', deleteTestimonial);

export default router;
