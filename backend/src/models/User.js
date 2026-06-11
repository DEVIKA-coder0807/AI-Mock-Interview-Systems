import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, trim: true, default: '' },
    experience: { type: String, default: '' },
    location: { type: String, default: '' },
    profileImage: { type: String, default: '' },
    isEmailVerified: { type: Boolean, default: false },
    emailVerificationOtpHash: { type: String, default: '', select: false },
    emailVerificationOtpExpiresAt: { type: Date, default: null, select: false }
  },
  {
    timestamps: true
  }
);

userSchema.index({ email: 1 });

const User = mongoose.model('User', userSchema);
export default User;
