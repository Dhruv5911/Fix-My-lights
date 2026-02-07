import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  category: string;
  subCategory?: string;
  brand: string;
  description: string;
  price: number;
  discount: number;
  finalPrice: number;
  stock: number;
  images: string[];
  specifications: Map<string, string>;
  rating: number;
  totalReviews: number;
  isActive: boolean;
  isFeatured: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Wires & Cables',
        'Switches & Sockets',
        'Fans',
        'Lights & Bulbs',
        'Air Conditioners',
        'MCB & Distribution Boards',
        'Stabilizers',
        'Inverters & Batteries',
        'Tools & Equipment',
        'Home Automation',
        'Safety Equipment',
        'Other'
      ]
    },
    subCategory: String,
    brand: {
      type: String,
      required: [true, 'Brand is required']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    discount: {
      type: Number,
      default: 0,
      min: [0, 'Discount cannot be negative'],
      max: [100, 'Discount cannot exceed 100%']
    },
    finalPrice: Number,
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'],
      default: 0
    },
    images: {
      type: [String],
      required: [true, 'At least one image is required']
    },
    specifications: {
      type: Map,
      of: String
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    totalReviews: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    tags: [String]
  },
  {
    timestamps: true
  }
);

// Calculate final price before saving
productSchema.pre('save', function (next) {
  this.finalPrice = this.price - (this.price * this.discount) / 100;
  next();
});

// Index for search
productSchema.index({ name: 'text', description: 'text', brand: 'text' });
productSchema.index({ category: 1, price: 1 });

export default mongoose.model<IProduct>('Product', productSchema);
