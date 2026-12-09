import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  createInquiry,
  getRestaurantInquiries,
  updateInquiryStatus,
  updateInquiry
} from '../controllers/cateringController.js';
import { protect, authorize } from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import { createCateringSchema } from '../middleware/schemas.js';
import { rateLimitKeyGenerator } from '../utils/deviceInfo.js';

const router = express.Router();

const cateringLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  keyGenerator: rateLimitKeyGenerator,
  validate: { keyGeneratorIpFallback: false },
  message: { success: false, message: 'Too many catering inquiries submitted. Please try again later.' }
});

// public route for submitting inquiries
router.post('/', cateringLimiter, validate(createCateringSchema), createInquiry);

// merchant/Admin routes for managing inquiries
router.get('/restaurant/:restaurantId', protect, authorize('merchant', 'admin'), getRestaurantInquiries);
router.put('/:id', protect, authorize('merchant', 'admin'), updateInquiry);
router.put('/:id/status', protect, authorize('merchant', 'admin'), updateInquiryStatus);

export default router;
