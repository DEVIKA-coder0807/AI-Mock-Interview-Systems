import Answer from '../models/Answer.js';
import Feedback from '../models/Feedback.js';
import Question from '../models/Question.js';
import aiService from './aiService.js';
import reportService from './reportService.js';
import { ApiError } from '../utils/apiResponse.js';

/**
 * Generates AI feedback for a single answer.
 * Evaluates technical knowledge, communication clarity, and confidence level.
 * Scoring scale: 0-100
 * - 85+: Excellent performance
 * - 70-84: Good understanding with room for improvement
 * - Below 70: Needs significant improvement
 */
const generateFeedback = async (answerId) => {
  const answer = await Answer.findById(answerId).populate('interviewId questionId');

  if (!answer) {
    throw new ApiError(404, 'Answer not found');
  }

  if (answer.feedbackId) {
    const feedback = await Feedback.findById(answer.feedbackId);
    return feedback;
  }

  const questionId = answer.questionId?._id || answer.questionId;
  const question = await Question.findById(questionId);
  if (!question) {
    throw new ApiError(404, 'Question not found for this answer');
  }

  const feedbackPayload = await aiService.generateAnswerFeedback({
    question: question.prompt,
    answer: answer.userAnswer,
    role: answer.interviewId.role,
    difficulty: answer.interviewId.difficulty
  });

  const feedback = await Feedback.create({
    answerId: answer._id,
    score: feedbackPayload.score,
    technicalKnowledge: feedbackPayload.technicalKnowledge,
    communicationClarity: feedbackPayload.communicationClarity,
    confidenceScore: feedbackPayload.confidenceScore,
    strengths: feedbackPayload.strengths,
    weaknesses: feedbackPayload.weaknesses,
    improvementSuggestions: feedbackPayload.improvementSuggestions,
    confidenceLevel: feedbackPayload.confidenceLevel
  });

  answer.feedbackId = feedback._id;
  await answer.save();

  return feedback;
};

/**
 * Gets all feedback for a specific interview.
 * Returns aggregated scores and individual answer feedback.
 */
const getInterviewFeedback = async (interviewId) => {
  const answers = await Answer.find({ interviewId })
    .populate('feedbackId')
    .populate('questionId', 'prompt topic');

  const feedbacks = answers
    .filter((a) => a.feedbackId)
    .map((a) => ({
      answerId: a._id,
      questionId: a.questionId?._id,
      questionPrompt: a.questionPrompt,
      topic: a.questionId?.topic,
      userAnswer: a.userAnswer,
      feedback: a.feedbackId
    }));

  if (feedbacks.length === 0) {
    return {
      totalAnswered: answers.length,
      feedbacks: [],
      aggregatedScores: null
    };
  }

  const scores = feedbacks.map((f) => f.feedback.score);
  const technicalScores = feedbacks.map((f) => f.feedback.technicalKnowledge || f.feedback.score);
  const communicationScores = feedbacks.map((f) => f.feedback.communicationClarity || f.feedback.score);
  const confidenceScores = feedbacks.map((f) => {
    const levelMap = { high: 85, medium: 70, low: 55 };
    return f.feedback.confidenceScore || levelMap[f.feedback.confidenceLevel?.toLowerCase()] || 70;
  });

  const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;

  return {
    totalAnswered: feedbacks.length,
    feedbacks,
    aggregatedScores: {
      overallScore: Math.round(avg(scores)),
      technicalScore: Math.round(avg(technicalScores)),
      communicationScore: Math.round(avg(communicationScores)),
      confidenceScore: Math.round(avg(confidenceScores))
    }
  };
};

/**
 * Gets feedback for a single answer.
 */
const getAnswerFeedback = async (answerId) => {
  const answer = await Answer.findById(answerId).populate('feedbackId questionId');

  if (!answer) {
    throw new ApiError(404, 'Answer not found');
  }

  if (!answer.feedbackId) {
    throw new ApiError(404, 'Feedback not yet generated for this answer');
  }

  return {
    answerId: answer._id,
    questionId: answer.questionId?._id,
    questionPrompt: answer.questionId?.prompt,
    userAnswer: answer.userAnswer,
    feedback: answer.feedbackId
  };
};

/**
 * Regenerates feedback for an answer (e.g., if answer is updated).
 */
const regenerateFeedback = async (answerId) => {
  const answer = await Answer.findById(answerId).populate('interviewId questionId');

  if (!answer) {
    throw new ApiError(404, 'Answer not found');
  }

  const questionId = answer.questionId?._id || answer.questionId;
  const question = await Question.findById(questionId);
  if (!question) {
    throw new ApiError(404, 'Question not found for this answer');
  }

  const feedbackPayload = await aiService.generateAnswerFeedback({
    question: question.prompt,
    answer: answer.userAnswer,
    role: answer.interviewId.role,
    difficulty: answer.interviewId.difficulty
  });

  let feedback;
  if (answer.feedbackId) {
    feedback = await Feedback.findByIdAndUpdate(
      answer.feedbackId,
      {
        score: feedbackPayload.score,
        technicalKnowledge: feedbackPayload.technicalKnowledge,
        communicationClarity: feedbackPayload.communicationClarity,
        confidenceScore: feedbackPayload.confidenceScore,
        strengths: feedbackPayload.strengths,
        weaknesses: feedbackPayload.weaknesses,
        improvementSuggestions: feedbackPayload.improvementSuggestions,
        confidenceLevel: feedbackPayload.confidenceLevel
      },
      { new: true }
    );
  } else {
    feedback = await Feedback.create({
      answerId: answer._id,
      score: feedbackPayload.score,
      technicalKnowledge: feedbackPayload.technicalKnowledge,
      communicationClarity: feedbackPayload.communicationClarity,
      confidenceScore: feedbackPayload.confidenceScore,
      strengths: feedbackPayload.strengths,
      weaknesses: feedbackPayload.weaknesses,
      improvementSuggestions: feedbackPayload.improvementSuggestions,
      confidenceLevel: feedbackPayload.confidenceLevel
    });

    answer.feedbackId = feedback._id;
    await answer.save();
  }

  await reportService.createReportIfComplete(answer.interviewId._id);

  return feedback;
};

export default {
  generateFeedback,
  getInterviewFeedback,
  getAnswerFeedback,
  regenerateFeedback
};
