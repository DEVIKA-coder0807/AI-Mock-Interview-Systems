import express from 'express';
import { param } from 'express-validator';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validationMiddleware.js';
import { getReportById } from '../controllers/reportController.js';

const router = express.Router();

router.get('/:id', authMiddleware, [param('id').isMongoId().withMessage('Valid report id is required')], validateRequest, getReportById);

export default router;
