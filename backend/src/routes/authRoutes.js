import express from 'express';
import { body } from 'express-validator';
import {
  register,
  login,
  verifyEmailOtp,
  resendEmailOtp,
  getProfile
} from '../controllers/authController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validationMiddleware.js';

const router = express.Router();

router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('A valid email is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
  ],
  validateRequest,
  register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('A valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  validateRequest,
  login
);

router.post(
  '/verify-otp',
  [
    body('email').isEmail().withMessage('A valid email is required'),
    body('otp').trim().isLength({ min: 6, max: 6 }).isNumeric().withMessage('A valid 6-digit OTP is required')
  ],
  validateRequest,
  verifyEmailOtp
);

router.post(
  '/resend-otp',
  [
    body('email').isEmail().withMessage('A valid email is required')
  ],
  validateRequest,
  resendEmailOtp
);

router.get('/profile', authMiddleware, getProfile);

export default router;
