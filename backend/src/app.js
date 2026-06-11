import dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import interviewRoutes from './routes/interviewRoutes.js';
import feedbackRoutes from './routes/feedbackRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

app.use(helmet());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
  })
);

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API healthy', data: {} });
});

app.get('/test', (req, res) => {
  res.status(200).json({ success: true, message: 'Backend test route passed', data: {} });
});

app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/resume', resumeRoutes);
app.use('/interviews', interviewRoutes);
app.use('/feedback', feedbackRoutes);
app.use('/report', reportRoutes);
app.use('/analytics', analyticsRoutes);

app.use(errorHandler);

export default app;
