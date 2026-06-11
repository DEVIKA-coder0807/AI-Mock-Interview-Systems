import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getCurrentUser, updateCurrentUser } from '../controllers/userController.js';

const router = express.Router();

router.get('/profile', authMiddleware, getCurrentUser);
router.put('/profile', authMiddleware, updateCurrentUser);

export default router;
