import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { ApiError } from '../utils/apiResponse.js';
import { sendOtpEmail } from '../utils/email.js';
import { generateToken } from '../utils/generateToken.js';

const OTP_EXPIRY_MINUTES = 5;

const hidePassword = (user) => {
  const {
    password,
    emailVerificationOtpHash,
    emailVerificationOtpExpiresAt,
    ...userData
  } = user.toObject();
  return userData;
};

const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const attachEmailOtp = async (user) => {
  const otp = generateOtp();
  user.emailVerificationOtpHash = await bcrypt.hash(otp, 12);
  user.emailVerificationOtpExpiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
  await user.save();

  await sendOtpEmail({
    to: user.email,
    name: user.name,
    otp
  });
};

const registerUser = async ({ name, email, password, role }) => {
  if (!name || !email || !password) {
    throw new ApiError(400, 'Name, email, and password are required');
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'Email is already registered');
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashedPassword, role });
  await attachEmailOtp(user);

  return { user: hidePassword(user), emailVerificationRequired: true };
};

const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    throw new ApiError(401, 'Invalid credentials');
  }

  if (!user.isEmailVerified) {
    throw new ApiError(403, 'Please verify your email before signing in');
  }

  const token = generateToken(user._id);
  return { user: hidePassword(user), token };
};

const verifyEmailOtp = async ({ email, otp }) => {
  if (!email || !otp) {
    throw new ApiError(400, 'Email and OTP are required');
  }

  if (!/^\d{6}$/.test(otp)) {
    throw new ApiError(400, 'OTP must be a 6-digit code');
  }

  const user = await User.findOne({ email }).select('+emailVerificationOtpHash +emailVerificationOtpExpiresAt');
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  if (user.isEmailVerified) {
    const token = generateToken(user._id);
    return { user: hidePassword(user), token };
  }

  if (!user.emailVerificationOtpHash || !user.emailVerificationOtpExpiresAt) {
    throw new ApiError(400, 'No active OTP found. Please request a new OTP');
  }

  if (user.emailVerificationOtpExpiresAt.getTime() < Date.now()) {
    user.emailVerificationOtpHash = '';
    user.emailVerificationOtpExpiresAt = null;
    await user.save();
    throw new ApiError(410, 'OTP has expired. Please request a new OTP');
  }

  const isOtpValid = await bcrypt.compare(otp, user.emailVerificationOtpHash);
  if (!isOtpValid) {
    throw new ApiError(400, 'Invalid OTP');
  }

  user.isEmailVerified = true;
  user.emailVerificationOtpHash = '';
  user.emailVerificationOtpExpiresAt = null;
  await user.save();

  const token = generateToken(user._id);
  return { user: hidePassword(user), token };
};

const resendEmailOtp = async ({ email }) => {
  if (!email) {
    throw new ApiError(400, 'Email is required');
  }

  const user = await User.findOne({ email }).select('+emailVerificationOtpHash +emailVerificationOtpExpiresAt');
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  if (user.isEmailVerified) {
    throw new ApiError(400, 'Email is already verified');
  }

  await attachEmailOtp(user);
  return { emailVerificationRequired: true };
};

export default {
  registerUser,
  loginUser,
  verifyEmailOtp,
  resendEmailOtp
};
