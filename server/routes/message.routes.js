import express from 'express';
import { createMessage } from '../controllers/message.controller.js';
import { contactRateLimiter } from '../middlewares/rateLimiter.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { messageValidators } from '../utils/validators.js';

const router = express.Router();

router.post('/', contactRateLimiter, messageValidators.create, validate, createMessage);

export default router;
