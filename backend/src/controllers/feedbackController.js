import feedbackService from '../services/feedbackService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const generateFeedback = async (req, res, next) => {
  try {
    const { answerId } = req.body;
    const feedback = await feedbackService.generateFeedback(answerId);
    return sendSuccess(res, 'Feedback generated successfully', { feedback }, 201);
  } catch (error) {
    next(error);
  }
};

export const getInterviewFeedback = async (req, res, next) => {
  try {
    const { interviewId } = req.params;
    const feedbackData = await feedbackService.getInterviewFeedback(interviewId);
    return sendSuccess(res, 'Interview feedback retrieved successfully', feedbackData);
  } catch (error) {
    next(error);
  }
};

export const getAnswerFeedback = async (req, res, next) => {
  try {
    const { answerId } = req.params;
    const feedbackData = await feedbackService.getAnswerFeedback(answerId);
    return sendSuccess(res, 'Answer feedback retrieved successfully', feedbackData);
  } catch (error) {
    next(error);
  }
};

export const regenerateFeedback = async (req, res, next) => {
  try {
    const { answerId } = req.params;
    const feedback = await feedbackService.regenerateFeedback(answerId);
    return sendSuccess(res, 'Feedback regenerated successfully', { feedback });
  } catch (error) {
    next(error);
  }
};
