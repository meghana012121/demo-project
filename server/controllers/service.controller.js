import { Service } from '../models/service.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';

export const getServices = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.available === 'true') filter.available = true;
    const services = await Service.find(filter).sort({ order: 1, createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, services, 'Services retrieved'));
  } catch (err) { next(err); }
};

export const createService = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.features === 'string') data.features = JSON.parse(data.features);
    if (typeof data.technologies === 'string') data.technologies = JSON.parse(data.technologies);
    if (typeof data.deliverables === 'string') data.deliverables = JSON.parse(data.deliverables);
    const service = await Service.create(data);
    return res.status(201).json(new ApiResponse(201, service, 'Service created'));
  } catch (err) { next(err); }
};

export const updateService = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (typeof data.features === 'string') data.features = JSON.parse(data.features);
    if (typeof data.technologies === 'string') data.technologies = JSON.parse(data.technologies);
    if (typeof data.deliverables === 'string') data.deliverables = JSON.parse(data.deliverables);
    const service = await Service.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!service) throw new ApiError(404, 'Service not found');
    return res.status(200).json(new ApiResponse(200, service, 'Service updated'));
  } catch (err) { next(err); }
};

export const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) throw new ApiError(404, 'Service not found');
    return res.status(200).json(new ApiResponse(200, null, 'Service deleted'));
  } catch (err) { next(err); }
};
