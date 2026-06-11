import api from './axiosInstance.js';

export const fetchAnalytics = async () => {
  const response = await api.get('/analytics/overview');
  return response.data.data;
};

export const fetchScoreTrends = async () => {
  const response = await api.get('/analytics/trends');
  return response.data.data.trends;
};

export const fetchInterviewHistory = async () => {
  const response = await api.get('/analytics/history');
  return response.data.data;
};