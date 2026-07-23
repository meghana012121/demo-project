import { body, param, query } from 'express-validator';

export const projectValidators = {
  create: [
    body('title').notEmpty().withMessage('Title is required').trim(),
    body('slug').notEmpty().withMessage('Slug is required').trim()
      .matches(/^[a-z0-9-]+$/).withMessage('Slug must be lowercase alphanumeric with hyphens'),
    body('tagline').notEmpty().withMessage('Tagline is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('techStack').isArray({ min: 1 }).withMessage('At least one tech stack item required'),
    body('category').optional().isIn(['Fullstack Web App', 'System Architecture', 'Mobile App', 'Cloud & AI', 'Open Source', 'Other']),
    body('liveUrl').optional().isURL().withMessage('Live URL must be valid'),
    body('githubUrl').optional().isURL().withMessage('GitHub URL must be valid'),
  ],
  update: [
    body('title').optional().notEmpty().trim(),
    body('tagline').optional().notEmpty(),
    body('liveUrl').optional().isURL().withMessage('Live URL must be valid'),
    body('githubUrl').optional().isURL().withMessage('GitHub URL must be valid'),
  ],
};

export const messageValidators = {
  create: [
    body('name').notEmpty().withMessage('Name is required').trim(),
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('message').notEmpty().withMessage('Message is required')
      .isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
  ],
};

export const blogValidators = {
  create: [
    body('title').notEmpty().withMessage('Title is required').trim(),
    body('slug').notEmpty().withMessage('Slug is required')
      .matches(/^[a-z0-9-]+$/).withMessage('Slug must be lowercase alphanumeric with hyphens'),
    body('excerpt').notEmpty().withMessage('Excerpt is required'),
    body('content').notEmpty().withMessage('Content is required'),
  ],
};

export const certificationValidators = {
  create: [
    body('title').notEmpty().withMessage('Title is required'),
    body('issuer').notEmpty().withMessage('Issuer is required'),
    body('issuedDate').notEmpty().withMessage('Issued date is required'),
  ],
};

export const achievementValidators = {
  create: [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('date').notEmpty().withMessage('Date is required'),
  ],
};

export const educationValidators = {
  create: [
    body('degree').notEmpty().withMessage('Degree is required'),
    body('field').notEmpty().withMessage('Field of study is required'),
    body('institution').notEmpty().withMessage('Institution is required'),
    body('startDate').notEmpty().withMessage('Start date is required'),
  ],
};

export const experienceValidators = {
  create: [
    body('role').notEmpty().withMessage('Role is required').trim(),
    body('company').notEmpty().withMessage('Company is required').trim(),
    body('startDate').notEmpty().withMessage('Start date is required').trim(),
    body('highlights').optional().isArray().withMessage('Highlights must be an array'),
  ],
};

export const skillValidators = {
  create: [
    body('name').notEmpty().withMessage('Skill name is required').trim(),
    body('category').notEmpty().withMessage('Category is required').trim(),
    body('iconName').notEmpty().withMessage('Icon name is required').trim(),
    body('proficiency').optional().isInt({ min: 0, max: 100 }).withMessage('Proficiency must be between 0 and 100'),
  ],
};

export const testimonialValidators = {
  create: [
    body('author').notEmpty().withMessage('Author is required').trim(),
    body('title').notEmpty().withMessage('Title is required').trim(),
    body('company').notEmpty().withMessage('Company is required').trim(),
    body('quote').notEmpty().withMessage('Quote is required').trim(),
  ],
};
