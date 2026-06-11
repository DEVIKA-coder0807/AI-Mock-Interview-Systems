import Report from '../models/Report.js';
import Interview from '../models/Interview.js';
import Answer from '../models/Answer.js';
import Feedback from '../models/Feedback.js';
import { ApiError } from '../utils/apiResponse.js';

const computeScore = (feedbacks) => {
  const total = feedbacks.reduce((sum, item) => sum + item.score, 0);
  return feedbacks.length ? total / feedbacks.length : 0;
};

const computeTechnicalScore = (feedbacks) => {
  const total = feedbacks.reduce((sum, item) => sum + (item.technicalKnowledge || item.score), 0);
  return feedbacks.length ? total / feedbacks.length : 0;
};

const computeCommunicationScore = (feedbacks) => {
  const total = feedbacks.reduce((sum, item) => sum + (item.communicationClarity || item.score), 0);
  return feedbacks.length ? total / feedbacks.length : 0;
};

const computeConfidenceScore = (feedbacks) => {
  const levelMap = { High: 85, Medium: 70, Low: 55 };
  const scores = feedbacks.map((f) => f.confidenceScore || levelMap[f.confidenceLevel] || 70);
  return scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
};

const uniqueList = (items, limit = 8) =>
  [...new Set(items.flatMap((item) => item || []).filter(Boolean))].slice(0, limit);

const createSummary = (averageScore) => {
  let recommendation = 'Keep practicing and submit additional answers for more feedback.';
  let finalRemarks = 'You are building good momentum, but your preparation can improve with additional refinement.';

  if (averageScore >= 85) {
    recommendation = 'You are well prepared for your next interview round.';
    finalRemarks = 'Strong performance overall with effective technical knowledge and clarity.';
  } else if (averageScore >= 70) {
    recommendation = 'Continue practicing targeted technical questions and answer structure.';
    finalRemarks = 'Good understanding is present; focus on polishing delivery and confidence.';
  }

  return { finalRemarks, recommendation };
};

const createReportIfComplete = async (interviewId) => {
  const interview = await Interview.findById(interviewId).populate('questionIds');
  if (!interview) {
    throw new ApiError(404, 'Interview not found');
  }

  const answers = await Answer.find({ interviewId, feedbackId: { $exists: true, $ne: null } }).populate('feedbackId');
  const questionCount = interview.questionIds.length;

  if (!questionCount || answers.length < questionCount) {
    return null;
  }

  const feedbacks = answers.map((answer) => answer.feedbackId).filter(Boolean);
  const averageScore = computeScore(feedbacks);
  const technicalScore = computeTechnicalScore(feedbacks);
  const communicationScore = computeCommunicationScore(feedbacks);
  const confidenceScore = computeConfidenceScore(feedbacks);
  const strengths = uniqueList(feedbacks.map((feedback) => feedback.strengths));
  const weaknesses = uniqueList(feedbacks.map((feedback) => feedback.weaknesses));
  const recommendations = uniqueList(feedbacks.map((feedback) => feedback.improvementSuggestions));
  const { finalRemarks, recommendation } = createSummary(averageScore);

  const existingReport = await Report.findOne({ interviewId });
  if (existingReport) {
    return existingReport;
  }

  const report = await Report.create({
    interviewId,
    userId: interview.userId,
    totalQuestions: questionCount,
    averageScore: Number(averageScore.toFixed(1)),
    communicationScore: Number(communicationScore.toFixed(1)),
    technicalScore: Number(technicalScore.toFixed(1)),
    confidenceScore: Number(confidenceScore.toFixed(1)),
    strengths,
    weaknesses,
    recommendations,
    finalRemarks,
    recommendation
  });

  return report;
};

const getReportById = async (reportId) => {
  const report = await Report.findById(reportId).populate('interviewId', 'role difficulty');
  if (!report) {
    throw new ApiError(404, 'Report not found');
  }
  return report;
};

export default {
  createReportIfComplete,
  getReportById
};
