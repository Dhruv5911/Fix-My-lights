import { Request, Response } from 'express';
import Booking from '../models/Booking.model';
import Electrician from '../models/Electrician.model';
import { sendSMS } from '../utils/sms';
import { io } from '../server';

// Generate 6-digit OTP
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private (Customer)
export const createBooking = async (req: Request, res: Response) => {
  try {
    const {
      electricianId,
      serviceType,
      description,
      address,
      scheduledDate,
      paymentMethod,
      amount
    } = req.body;

    // Check if electrician exists and is available
    const electrician = await Electrician.findOne({ 
      userId: electricianId,
      availability: true,
      isVerified: true
    });

    if (!electrician) {
      return res.status(404).json({
        success: false,
        message: 'Electrician not available'
      });
    }

    // Create booking
    const booking = await Booking.create({
      customerId: req.user?.id,
      electricianId,
      serviceType,
      description,
      address,
      scheduledDate,
      paymentMethod,
      paymentStatus: paymentMethod === 'online' ? 'paid' : 'pending',
      amount
    });

    // Populate booking details
    await booking.populate('customerId electricianId', 'name email phone profileImage');

    // Send real-time notification to electrician
    const socketIO = req.app.get('io');
    socketIO.to(electricianId.toString()).emit('new-booking', {
      bookingId: booking._id,
      customer: booking.customerId,
      serviceType: booking.serviceType,
      scheduledDate: booking.scheduledDate
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get all bookings (customer or electrician)
// @route   GET /api/bookings
// @access  Private
export const getBookings = async (req: Request, res: Response) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const userId = req.user?.id;
    const userType = req.user?.userType;

    let query: any = {};

    // Filter based on user type
    if (userType === 'customer') {
      query.customerId = userId;
    } else if (userType === 'electrician') {
      query.electricianId = userId;
    }

    // Filter by status if provided
    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate('customerId electricianId', 'name email phone profileImage address')
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Booking.countDocuments(query);

    res.status(200).json({
      success: true,
      data: bookings,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Accept booking (Electrician)
// @route   PUT /api/bookings/:id/accept
// @access  Private (Electrician)
export const acceptBooking = async (req: Request, res: Response) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Verify electrician
    if (booking.electricianId.toString() !== req.user?.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    booking.status = 'accepted';
    await booking.save();

    // Notify customer
    const socketIO = req.app.get('io');
    socketIO.to(booking.customerId.toString()).emit('booking-accepted', {
      bookingId: booking._id
    });

    res.status(200).json({
      success: true,
      message: 'Booking accepted',
      data: booking
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Mark booking as in-progress
// @route   PUT /api/bookings/:id/start
// @access  Private (Electrician)
export const startBooking = async (req: Request, res: Response) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.electricianId.toString() !== req.user?.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    booking.status = 'in-progress';
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking started',
      data: booking
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Complete booking and generate OTP
// @route   PUT /api/bookings/:id/complete
// @access  Private (Electrician)
export const completeBooking = async (req: Request, res: Response) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('customerId', 'phone');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.electricianId.toString() !== req.user?.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Generate OTP
    const otp = generateOTP();
    booking.otp = otp;
    booking.status = 'completed';
    booking.completedDate = new Date();
    await booking.save();

    // Send OTP to customer via SMS
    const customerPhone = (booking.customerId as any).phone;
    await sendSMS(
      customerPhone,
      `Your Fix My Lights service completion OTP is: ${otp}. Please share this with your electrician to confirm job completion.`
    );

    // Notify customer
    const socketIO = req.app.get('io');
    socketIO.to(booking.customerId.toString()).emit('booking-completed', {
      bookingId: booking._id,
      otp
    });

    res.status(200).json({
      success: true,
      message: 'OTP sent to customer',
      data: { bookingId: booking._id }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Verify OTP and confirm completion
// @route   PUT /api/bookings/:id/verify-otp
// @access  Private (Customer)
export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { otp } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.customerId.toString() !== req.user?.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (booking.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP'
      });
    }

    booking.otpVerified = true;
    
    // Update payment status if cash
    if (booking.paymentMethod === 'cash') {
      booking.paymentStatus = 'paid';
    }

    await booking.save();

    // Update electrician stats
    await Electrician.findOneAndUpdate(
      { userId: booking.electricianId },
      { $inc: { completedJobs: 1, totalJobs: 1 } }
    );

    res.status(200).json({
      success: true,
      message: 'Booking verified and completed',
      data: booking
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
export const cancelBooking = async (req: Request, res: Response) => {
  try {
    const { reason } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check authorization
    const userId = req.user?.id;
    if (
      booking.customerId.toString() !== userId &&
      booking.electricianId.toString() !== userId
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    booking.status = 'cancelled';
    booking.cancellationReason = reason;
    
    // Refund if paid online
    if (booking.paymentMethod === 'online' && booking.paymentStatus === 'paid') {
      booking.paymentStatus = 'refunded';
      // TODO: Implement actual refund logic with Razorpay
    }

    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking cancelled',
      data: booking
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};
