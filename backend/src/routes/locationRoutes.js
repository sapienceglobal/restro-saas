import express from 'express';
import rateLimit from 'express-rate-limit';
import { getAutocompleteSuggestions, getPlaceDetails, reverseGeocode, geocodeAddress } from '../controllers/locationController.js';
import { rateLimitKeyGenerator } from '../utils/deviceInfo.js';

const router = express.Router();

const locationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  keyGenerator: rateLimitKeyGenerator,
  validate: { keyGeneratorIpFallback: false },
  message: { success: false, message: 'Too many location requests. Please try again shortly.' }
});

router.use(locationLimiter);

router.get('/autocomplete', getAutocompleteSuggestions);
router.get('/place', getPlaceDetails);
router.get('/geocode', geocodeAddress);
router.get('/reverse-geocode', reverseGeocode);

export default router;
