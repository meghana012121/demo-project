import express from 'express';
import { getProfile, upsertProfile } from '../controllers/profile.controller.js';
import { validate } from '../middlewares/validate.middleware.js';

const router = express.Router();

router.get('/', getProfile);
router.put('/', upsertProfile);

export default router;
