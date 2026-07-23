import dotenv from 'dotenv';

dotenv.config();

import app from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

// Initialize MongoDB Connection
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`[Server] Portfolio REST API listening at http://localhost:${PORT}`);
  });
});
