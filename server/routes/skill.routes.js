import express from 'express';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../controllers/skill.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { skillValidators } from '../utils/validators.js';

const router = express.Router();

router.get('/', getSkills);
router.post('/', skillValidators.create, validate, createSkill);
router.put('/:id', skillValidators.create, validate, updateSkill);
router.delete('/:id', deleteSkill);

export default router;
