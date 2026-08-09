import express from 'express';
import projectRoutes from './project.routes.js';
import experienceRoutes from './experience.routes.js';
import skillRoutes from './skill.routes.js';
import messageRoutes from './message.routes.js';
import testimonialRoutes from './testimonial.routes.js';
import profileRoutes from './profile.routes.js';
import educationRoutes from './education.routes.js';
import serviceRoutes from './service.routes.js';
import achievementRoutes from './achievement.routes.js';
import certificationRoutes from './certification.routes.js';
import blogRoutes from './blog.routes.js';
import resumeRoutes from './resume.routes.js';

const router = express.Router();

router.use('/projects', projectRoutes);
router.use('/experience', experienceRoutes);
router.use('/skills', skillRoutes);
router.use('/messages', messageRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/profile', profileRoutes);
router.use('/education', educationRoutes);
router.use('/services', serviceRoutes);
router.use('/achievements', achievementRoutes);
router.use('/certifications', certificationRoutes);
router.use('/blogs', blogRoutes);
router.use('/resume', resumeRoutes);

export default router;
