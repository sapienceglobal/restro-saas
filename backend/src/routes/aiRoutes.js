import express from 'express';
import rateLimit from 'express-rate-limit';
import { protect, authorize } from '../middleware/auth.js';
import { predictSales, smartPricing, recommendFood, searchMenu } from '../controllers/aiController.js';
import { rateLimitKeyGenerator } from '../utils/deviceInfo.js';

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  keyGenerator: rateLimitKeyGenerator,
  validate: { keyGeneratorIpFallback: false },
  message: { success: false, message: 'Too many AI requests. Please try again in a few minutes.' }
});

router.post('/predict', protect, authorize('merchant', 'admin'), predictSales);
router.post('/smart-pricing', protect, authorize('merchant', 'admin'), smartPricing);
router.post('/recommend', aiLimiter, recommendFood); // public/customer facing
router.post('/search', aiLimiter, searchMenu); // public/customer facing

export default router;
