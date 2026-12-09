import express from 'express';
import rateLimit from 'express-rate-limit';
import { submitContactMessage, getMerchantMessages, updateMessageStatus, deleteContactMessage } from '../controllers/contactController.js';
import { protect, authorize } from '../middleware/auth.js';
import { rateLimitKeyGenerator } from '../utils/deviceInfo.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  keyGenerator: rateLimitKeyGenerator,
  validate: { keyGeneratorIpFallback: false },
  message: { success: false, message: 'Too many messages sent. Please try again later.' }
});

// public routes to submit a message
router.post('/', contactLimiter, submitContactMessage);
router.post('/submit', contactLimiter, submitContactMessage);
router.post('/public/contact', contactLimiter, submitContactMessage);

// protected routes for merchants/admins
router.get('/merchant/messages', protect, authorize('merchant', 'admin'), getMerchantMessages);
router.patch('/merchant/messages/:id', protect, authorize('merchant', 'admin'), updateMessageStatus);
router.delete('/merchant/messages/:id', protect, authorize('merchant', 'admin'), deleteContactMessage);

export default router;
