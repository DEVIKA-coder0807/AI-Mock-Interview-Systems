import express from 'express';
import { body, param } from 'express-validator';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validationMiddleware.js';
import {
  generateInterview,
  getInterviewById,
  submitAnswer,
  getLatestInterviewResults,
  getInterviewHistory
} from '../controllers/interviewController.js';

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/generate',
  [
    body('role').trim().notEmpty().withMessage('Role is required'),
    body('difficulty').trim().notEmpty().withMessage('Difficulty is required'),
    body('questionCount')
      .isInt({ min: 1, max: 20 })
      .withMessage('Number of questions must be between 1 and 20')
  ],
  validateRequest,
  generateInterview
);

router.get('/results', getLatestInterviewResults);
router.get('/history', getInterviewHistory);

router.get(
  '/:interviewId',
  [param('interviewId').isMongoId().withMessage('Valid interviewId is required')],
  validateRequest,
  getInterviewById
);

router.post(
  '/:interviewId/answer',
  [
    body('questionId').isMongoId().withMessage('Valid questionId is required'),
    body('userAnswer').trim().notEmpty().withMessage('Answer text is required'),
    body('answerType')
      .optional()
      .isIn(['text', 'voice'])
      .withMessage('Answer type must be text or voice')
  ],
  validateRequest,
  submitAnswer
);

export default router;
