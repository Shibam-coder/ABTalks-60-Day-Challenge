import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import studentRoutes from './routes/studentRoutes.js';
import challengeRoutes from './routes/challengeRoutes.js';
import submissionRoutes from './routes/submissionRoutes.js';
import devRoutes from './routes/devRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Security & Logging middleware
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(morgan('dev'));
app.use(express.json());

// API Routes
app.use('/api', studentRoutes);
app.use('/api', challengeRoutes);
app.use('/api', submissionRoutes);
app.use('/api', devRoutes);

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use(errorHandler);

export default app;
