import express from 'express';
import { getCertifications, createCertification, updateCertification, deleteCertification } from '../controllers/certification.controller.js';
import { upload } from '../utils/upload.js';
import { validate } from '../middlewares/validate.middleware.js';
import { certificationValidators } from '../utils/validators.js';

const router = express.Router();

router.get('/', getCertifications);
router.post('/', upload.single('badge'), certificationValidators.create, validate, createCertification);
router.put('/:id', upload.single('badge'), certificationValidators.create, validate, updateCertification);
router.delete('/:id', deleteCertification);

export default router;
