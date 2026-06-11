import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getAnalyticsOverview, getAnalyticsTrends, getInterviewHistory } from '../controllers/analyticsController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/overview', getAnalyticsOverview);
router.get('/trends', getAnalyticsTrends);
router.get('/history', getInterviewHistory);

export default router;
