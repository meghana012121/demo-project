import { Message } from '../models/message.model.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { ApiError } from '../utils/apiError.js';
import { sendContactNotification } from '../services/email.service.js';

export const createMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      throw new ApiError(400, 'Name, email, and message are required fields');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new ApiError(400, 'Please provide a valid email address');
    }

    let savedMessage = { name, email, subject, message, createdAt: new Date() };

    try {
      savedMessage = await Message.create({
        name,
        email,
        subject: subject || 'General Inquiry',
        message,
        ipAddress: req.ip || req.headers['x-forwarded-for'] || '127.0.0.1',
      });
    } catch (dbErr) {
      console.warn('[DB Notice] MongoDB store skipped for message submission');
    }

    // Trigger asynchronous email dispatch
    sendContactNotification({ name, email, subject: subject || 'Portfolio Contact', message });

    return res.status(201).json(
      new ApiResponse(
        201,
        { id: savedMessage._id || 'local-msg-id', name, email },
        'Thank you! Your message has been transmitted successfully.'
      )
    );
  } catch (error) {
    next(error);
  }
};
