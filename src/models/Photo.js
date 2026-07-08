import mongoose from 'mongoose';

const PhotoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    category: {
      type: String,
      enum: ['Wedding', 'Pre-Wedding', 'Portrait', 'Events', 'Corporate'],
      required: true,
    },
    cloudinaryId: { type: String, required: true },
    url: { type: String, required: true },
    thumbnailUrl: { type: String },
    width: { type: Number },
    height: { type: Number },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Photo ||
  mongoose.model('Photo', PhotoSchema);
