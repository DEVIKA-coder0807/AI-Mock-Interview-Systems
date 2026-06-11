import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { resumeUpload } from '../middleware/uploadMiddleware.js';
import { getLatestResumeAnalysis, uploadResume } from '../controllers/resumeController.js';

const router = express.Router();

router.post('/upload', authMiddleware, resumeUpload.single('resume'), uploadResume);
router.get('/latest', authMiddleware, getLatestResumeAnalysis);

export default router;
