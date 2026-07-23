import { Resume } from '../models/resume.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { deleteFile } from '../utils/upload.js';
import path from 'path';
import fs from 'fs';

export const getActiveResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ active: true }).sort({ createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, resume, 'Resume retrieved'));
  } catch (err) { next(err); }
};

export const downloadResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { active: true },
      { $inc: { downloadCount: 1 } },
      { new: true }
    );
    if (!resume?.file?.url) throw new ApiError(404, 'No active resume found');
    const filePath = `.${resume.file.url}`;
    if (!fs.existsSync(filePath)) throw new ApiError(404, 'Resume file not found on disk');
    res.setHeader('Content-Disposition', `attachment; filename="resume.pdf"`);
    res.setHeader('Content-Type', 'application/pdf');
    return res.sendFile(path.resolve(filePath));
  } catch (err) { next(err); }
};

export const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) throw new ApiError(400, 'No file uploaded');
    const fileUrl = `/uploads/files/${req.file.filename}`;
    await Resume.updateMany({}, { active: false });
    const resume = await Resume.create({
      label: req.body.label || 'Portfolio Resume',
      version: req.body.version || new Date().toISOString().split('T')[0],
      file: { url: fileUrl, format: 'pdf', sizeBytes: req.file.size },
      active: true,
    });
    return res.status(201).json(new ApiResponse(201, resume, 'Resume uploaded'));
  } catch (err) { next(err); }
};

export const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findByIdAndDelete(req.params.id);
    if (!resume) throw new ApiError(404, 'Resume not found');
    if (resume?.file?.url) deleteFile(resume.file.url);
    return res.status(200).json(new ApiResponse(200, null, 'Resume deleted'));
  } catch (err) { next(err); }
};
