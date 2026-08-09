import express from 'express';
import { getActiveResume, downloadResume, uploadResume, deleteResume } from '../controllers/resume.controller.js';
import { upload } from '../utils/upload.js';

const router = express.Router();

router.get('/', getActiveResume);
router.get('/download', downloadResume);
router.post('/upload', upload.single('file'), uploadResume);
router.delete('/:id', deleteResume);

export default router;
