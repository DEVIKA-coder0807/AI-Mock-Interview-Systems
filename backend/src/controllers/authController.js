import authService from '../services/authService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const { user, emailVerificationRequired } = await authService.registerUser({ name, email, password, role });
    return sendSuccess(
      res,
      'User registered successfully. Verification OTP sent to email',
      { user, emailVerificationRequired },
      201
    );
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.loginUser({ email, password });
    return sendSuccess(res, 'User signed in successfully', { user, token });
  } catch (error) {
    next(error);
  }
};

export const verifyEmailOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const { user, token } = await authService.verifyEmailOtp({ email, otp });
    return sendSuccess(res, 'Email verified successfully', { user, token });
  } catch (error) {
    next(error);
  }
};

export const resendEmailOtp = async (req, res, next) => {
  try {
    const { email } = req.body;
    const result = await authService.resendEmailOtp({ email });
    return sendSuccess(res, 'Verification OTP resent successfully', result);
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    return sendSuccess(res, 'Current user profile retrieved', { user: req.user });
  } catch (error) {
    next(error);
  }
};
