import express from 'express';
import { body, param } from 'express-validator';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validationMiddleware.js';
import {
  generateFeedback,
  getInterviewFeedback,
  getAnswerFeedback,
  regenerateFeedback
} from '../controllers/feedbackController.js';

const router = express.Router();

router.post(
  '/generate',
  authMiddleware,
  [body('answerId').isMongoId().withMessage('Valid answerId is required')],
  validateRequest,
  generateFeedback
);

router.get(
  '/interview/:interviewId',
  authMiddleware,
  [param('interviewId').isMongoId().withMessage('Valid interviewId is required')],
  validateRequest,
  getInterviewFeedback
);

router.get(
  '/answer/:answerId',
  authMiddleware,
  [param('answerId').isMongoId().withMessage('Valid answerId is required')],
  validateRequest,
  getAnswerFeedback
);

router.post(
  '/regenerate/:answerId',
  authMiddleware,
  [param('answerId').isMongoId().withMessage('Valid answerId is required')],
  validateRequest,
  regenerateFeedback
);

export default router;
