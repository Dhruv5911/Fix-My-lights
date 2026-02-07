import mongoose, { Document, Schema } from 'mongoose';

export interface IBooking extends Document {
  customerId: mongoose.Types.ObjectId;
  electricianId: mongoose.Types.ObjectId;
  serviceType: string;
  description: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
  scheduledDate: Date;
  completedDate?: Date;
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'cancelled';
  paymentMethod: 'online' | 'cash';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  amount: number;
  otp?: string;
  otpVerified: boolean;
  cancellationReason?: string;
  images?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    customerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    electricianId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    serviceType: {
      type: String,
      required: [true, 'Service type is required'],
      enum: [
        'Wiring',
        'AC Installation',
        'AC Repair',
        'Fan Installation',
        'Fan Repair',
        'Switch/Socket Installation',
        'Circuit Breaker',
        'Lighting Installation',
        'Appliance Repair',
        'Home Automation',
        'Meter Installation',
        'Voltage Stabilizer',
        'Generator Installation',
        'Earthing',
        'Emergency Service',
        'Other'
      ]
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: { type: String, required: true },
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    },
    scheduledDate: {
      type: Date,
      required: [true, 'Scheduled date is required']
    },
    completedDate: Date,
    status: {
      type: String,
      enum: ['pending', 'accepted', 'in-progress', 'completed', 'cancelled'],
      default: 'pending'
    },
    paymentMethod: {
      type: String,
      enum: ['online', 'cash'],
      required: true
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded'],
      default: 'pending'
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0, 'Amount cannot be negative']
    },
    otp: String,
    otpVerified: {
      type: Boolean,
      default: false
    },
    cancellationReason: String,
    images: [String]
  },
  {
    timestamps: true
  }
);

// Index for queries
bookingSchema.index({ customerId: 1, status: 1 });
bookingSchema.index({ electricianId: 1, status: 1 });
bookingSchema.index({ scheduledDate: 1 });

export default mongoose.model<IBooking>('Booking', bookingSchema);
