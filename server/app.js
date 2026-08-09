import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRoutes from './routes/api.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { apiRateLimiter } from './middlewares/rateLimiter.middleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  })
);

// Body Parsing & Rate Limiting
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use('/api', apiRateLimiter);

// Health Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve frontend build for root requests
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDistPath));

app.get('/', (req, res) => {
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

// API Base Endpoint
app.get(['/api/v1', '/api/v1/'], (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Portfolio API is running',
    version: 'v1',
    endpoints: {
      health: '/health',
      projects: '/api/v1/projects',
      experience: '/api/v1/experience',
      skills: '/api/v1/skills',
      testimonials: '/api/v1/testimonials',
      messages: '/api/v1/messages',
      profile: '/api/v1/profile',
      education: '/api/v1/education',
      services: '/api/v1/services',
      achievements: '/api/v1/achievements',
      certifications: '/api/v1/certifications',
      blogs: '/api/v1/blogs',
      resume: '/api/v1/resume',
    },
  });
});

// Static Assets
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/v1', apiRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;
