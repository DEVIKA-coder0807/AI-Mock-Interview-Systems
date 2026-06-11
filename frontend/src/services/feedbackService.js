import api from './axiosInstance.js';

export const getInterviewFeedback = async (interviewId) => {
  const response = await api.get(`/feedback/interview/${interviewId}`);
  return response.data.data;
};

export const getAnswerFeedback = async (answerId) => {
  const response = await api.get(`/feedback/answer/${answerId}`);
  return response.data.data;
};

export const regenerateFeedback = async (answerId) => {
  const response = await api.post(`/feedback/regenerate/${answerId}`);
  return response.data.data;
};
