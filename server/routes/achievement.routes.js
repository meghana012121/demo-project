import express from 'express';
import { getAchievements, createAchievement, updateAchievement, deleteAchievement } from '../controllers/achievement.controller.js';
import { upload } from '../utils/upload.js';
import { validate } from '../middlewares/validate.middleware.js';
import { achievementValidators } from '../utils/validators.js';

const router = express.Router();

router.get('/', getAchievements);
router.post('/', upload.single('image'), achievementValidators.create, validate, createAchievement);
router.put('/:id', upload.single('image'), achievementValidators.create, validate, updateAchievement);
router.delete('/:id', deleteAchievement);

export default router;
