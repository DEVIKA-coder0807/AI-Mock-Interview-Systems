import api from './axiosInstance.js';

export const fetchInterviewResults = async () => {
  const response = await api.get('/interviews/results');
  return response.data.data;
};
