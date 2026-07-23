import { Certification } from '../models/certification.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { optimizeImage, deleteFile } from '../utils/upload.js';

export const getCertifications = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.featured === 'true') filter.featured = true;
    const certs = await Certification.find(filter).sort({ order: 1, createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, certs, 'Certifications retrieved'));
  } catch (err) { next(err); }
};

export const createCertification = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.skills === 'string') data.skills = JSON.parse(data.skills);
    if (req.file) {
      const optimized = await optimizeImage(req.file.path, { maxWidth: 600 });
      data.badge = { ...optimized, alt: data.title };
    }
    const cert = await Certification.create(data);
    return res.status(201).json(new ApiResponse(201, cert, 'Certification created'));
  } catch (err) { next(err); }
};

export const updateCertification = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.skills === 'string') data.skills = JSON.parse(data.skills);
    if (req.file) {
      const existing = await Certification.findById(req.params.id);
      if (existing?.badge?.url) deleteFile(existing.badge.url);
      const optimized = await optimizeImage(req.file.path, { maxWidth: 600 });
      data.badge = { ...optimized, alt: data.title || existing?.title };
    }
    const cert = await Certification.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!cert) throw new ApiError(404, 'Certification not found');
    return res.status(200).json(new ApiResponse(200, cert, 'Certification updated'));
  } catch (err) { next(err); }
};

export const deleteCertification = async (req, res, next) => {
  try {
    const cert = await Certification.findByIdAndDelete(req.params.id);
    if (!cert) throw new ApiError(404, 'Certification not found');
    if (cert?.badge?.url) deleteFile(cert.badge.url);
    return res.status(200).json(new ApiResponse(200, null, 'Certification deleted'));
  } catch (err) { next(err); }
};
