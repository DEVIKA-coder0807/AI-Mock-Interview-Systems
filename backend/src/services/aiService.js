import { analyzeResumeText, generateInterviewQuestions, generateFeedbackForAnswer } from '../config/aiProvider.js';

const createInterviewQuestions = async (payload) => {
  return await generateInterviewQuestions(payload);
};

const generateAnswerFeedback = async (payload) => {
  return await generateFeedbackForAnswer(payload);
};

const analyzeResume = async (payload) => {
  return await analyzeResumeText(payload);
};

export default {
  createInterviewQuestions,
  generateAnswerFeedback,
  analyzeResume
};
