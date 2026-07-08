import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    eventType: {
      type: String,
      enum: ['commercial', 'editorial', 'portrait', 'wedding', 'other'],
      default: 'other',
    },
    date: { type: Date },
    location: { type: String, trim: true },
    message: { type: String },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

export default mongoose.models.Booking ||
  mongoose.model('Booking', BookingSchema);
