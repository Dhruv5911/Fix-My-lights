import express from 'express';
import {
  createBooking,
  getBookings,
  acceptBooking,
  startBooking,
  completeBooking,
  verifyOTP,
  cancelBooking
} from '../controllers/booking.controller';
import { protect, authorize } from '../middleware/auth.middleware';

const router = express.Router();

router.post('/', protect, authorize('customer'), createBooking);
router.get('/', protect, getBookings);
router.put('/:id/accept', protect, authorize('electrician'), acceptBooking);
router.put('/:id/start', protect, authorize('electrician'), startBooking);
router.put('/:id/complete', protect, authorize('electrician'), completeBooking);
router.put('/:id/verify-otp', protect, authorize('customer'), verifyOTP);
router.put('/:id/cancel', protect, cancelBooking);

export default router;
