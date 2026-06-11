import api from './axiosInstance.js';

export const fetchInterviewQuestions = async ({
  role,
  difficulty,
  questionCount,
  topic
}) => {
  const response = await api.post('/interviews/generate', {
    role,
    difficulty,
    questionCount,
    topic
  });

  return response.data.data;
};

export const fetchInterviewSession = async (interviewId) => {
  const response = await api.get(`/interviews/${interviewId}`);
  return response.data.data;
};

export const submitInterviewResponse = async ({ interviewId, questionId, userAnswer, answerType }) => {
  const response = await api.post(`/interviews/${interviewId}/answer`, { questionId, userAnswer, answerType });
  return response.data.data;
};
