import api from './axiosInstance.js';

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (payload) => {
  const response = await api.post('/auth/register', payload);
  return response.data;
};

export const verifyEmailOtp = async (payload) => {
  const response = await api.post('/auth/verify-otp', payload);
  return response.data;
};

export const resendEmailOtp = async (payload) => {
  const response = await api.post('/auth/resend-otp', payload);
  return response.data;
};

export const refreshToken = async () => {
  const response = await api.post('/auth/refresh');
  return response.data;
};
