import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema(
  {
    // Studio identity
    studioName: { type: String, default: 'Rohit Studio' },
    tagline: { type: String, default: 'Mastering the art of visual storytelling' },

    // Contact details
    address: { type: String, default: '42 Avenue Montaigne, 75008 Paris, France' },
    phone: { type: String, default: '+33 1 23 45 67 89' },
    email: { type: String, default: 'hello@rohitstudio.com' },

    // Social links
    instagram: { type: String, default: '' },
    facebook: { type: String, default: '' },
    whatsapp: { type: String, default: '' },

    // Business hours
    workingHours: { type: String, default: 'Mon–Sat: 9AM – 7PM' },

    // Email notification recipient (who gets contact/booking alerts)
    notificationEmail: { type: String, default: 'hello@rohitstudio.com' },

    // SEO
    metaDescription: {
      type: String,
      default:
        'Rohit Studio — luxury photography studio specializing in cinematic wedding, portrait, and event photography.',
    },
  },
  { timestamps: true }
);

// Only ever one settings document (singleton)
SettingsSchema.statics.getSingleton = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

export default mongoose.models.Settings ||
  mongoose.model('Settings', SettingsSchema);
