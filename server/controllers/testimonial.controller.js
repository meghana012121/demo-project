import { Testimonial } from '../models/testimonial.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';

export const getTestimonials = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.featured === 'true') filter.featured = true;

    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, testimonials, 'Testimonials retrieved successfully'));
  } catch (error) {
    next(error);
  }
};

export const createTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.create(req.body);
    return res.status(201).json(new ApiResponse(201, testimonial, 'Testimonial created successfully'));
  } catch (error) {
    next(error);
  }
};

export const updateTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!testimonial) throw new ApiError(404, 'Testimonial not found');
    return res.status(200).json(new ApiResponse(200, testimonial, 'Testimonial updated successfully'));
  } catch (error) {
    next(error);
  }
};

export const deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) throw new ApiError(404, 'Testimonial not found');
    return res.status(200).json(new ApiResponse(200, null, 'Testimonial deleted successfully'));
  } catch (error) {
    next(error);
  }
};
