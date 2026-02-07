import mongoose, { Document, Schema } from 'mongoose';

export interface IElectrician extends Document {
  userId: mongoose.Types.ObjectId;
  skills: string[];
  experience: number;
  certifications: string[];
  hourlyRate: number;
  availability: boolean;
  rating: number;
  totalJobs: number;
  completedJobs: number;
  documents: {
    idProof: string;
    certificateProof: string[];
  };
  workingAreas: string[];
  bio?: string;
  isVerified: boolean;
  bankDetails?: {
    accountNumber: string;
    ifscCode: string;
    accountHolderName: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const electricianSchema = new Schema<IElectrician>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    skills: {
      type: [String],
      required: [true, 'At least one skill is required'],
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
        'Other'
      ]
    },
    experience: {
      type: Number,
      required: [true, 'Experience is required'],
      min: [0, 'Experience cannot be negative']
    },
    certifications: {
      type: [String],
      default: []
    },
    hourlyRate: {
      type: Number,
      required: [true, 'Hourly rate is required'],
      min: [100, 'Hourly rate must be at least ₹100']
    },
    availability: {
      type: Boolean,
      default: true
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    totalJobs: {
      type: Number,
      default: 0
    },
    completedJobs: {
      type: Number,
      default: 0
    },
    documents: {
      idProof: {
        type: String,
        required: [true, 'ID proof is required']
      },
      certificateProof: [String]
    },
    workingAreas: {
      type: [String],
      required: [true, 'At least one working area is required']
    },
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters']
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    bankDetails: {
      accountNumber: String,
      ifscCode: String,
      accountHolderName: String
    }
  },
  {
    timestamps: true
  }
);

// Index for searching
electricianSchema.index({ skills: 1, workingAreas: 1, rating: -1 });

export default mongoose.model<IElectrician>('Electrician', electricianSchema);
