import interviewService from '../services/interviewService.js';
import Answer from '../models/Answer.js';
import Report from '../models/Report.js';
import { sendSuccess, ApiError } from '../utils/apiResponse.js';

export const generateInterview = async (req, res, next) => {
  try {
    const { role, difficulty, questionCount, customRole,topic } = req.body;
    const interview = await interviewService.createInterview({
      userId: req.user._id,
      role,
      difficulty,
      questionCount,
      customRole,
      topic
    });

    return sendSuccess(res, 'Interview generated successfully', { interview }, 201);
  } catch (error) {
    next(error);
  }
};

export const getInterviewById = async (req, res, next) => {
  try {
    const { interviewId } = req.params;
    const interview = await interviewService.getInterviewById(interviewId);
    return sendSuccess(res, 'Interview loaded successfully', { interview });
  } catch (error) {
    next(error);
  }
};

export const submitAnswer = async (req, res, next) => {
  try {
    const { interviewId } = req.params;
    const { questionId, userAnswer, answerType } = req.body;
    const result = await interviewService.submitAnswer({
      userId: req.user._id,
      interviewId,
      questionId,
      userAnswer,
      answerType
    });

    return sendSuccess(res, 'Answer submitted successfully', { result }, 201);
  } catch (error) {
    next(error);
  }
};

export const getLatestInterviewResults = async (req, res, next) => {
  try {
    const latestReport = await Report.findOne({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .populate('interviewId', 'role difficulty');

    if (!latestReport) {
      return sendSuccess(res, 'No interview results available yet', {
        score: null,
        communication: null,
        technical: null,
        confidence: null,
        strengths: [],
        weaknesses: [],
        recommendations: [],
        interview: null
      });
    }

    const answers = await Answer.find({
      interviewId: latestReport.interviewId._id,
      feedbackId: { $exists: true, $ne: null }
    }).populate('feedbackId');

    if (answers.length === 0) {
      return sendSuccess(res, 'No interview results available yet', {
        score: null,
        communication: null,
        technical: null,
        confidence: null,
        strengths: [],
        weaknesses: [],
        recommendations: [],
        interview: null
      });
    }

    const uniqueList = (items) =>
      [...new Set(items.flatMap((item) => item || []).filter(Boolean))].slice(0, 5);

    return sendSuccess(res, 'Latest interview results retrieved successfully', {
      score: latestReport.averageScore,
      communication: latestReport.communicationScore,
      technical: latestReport.technicalScore,
      confidence: latestReport.confidenceScore,
      strengths: latestReport.strengths?.length ? latestReport.strengths : uniqueList(answers.map((answer) => answer.feedbackId?.strengths)),
      weaknesses: latestReport.weaknesses?.length ? latestReport.weaknesses : uniqueList(answers.map((answer) => answer.feedbackId?.weaknesses)),
      recommendations: latestReport.recommendations?.length
        ? latestReport.recommendations
        : uniqueList(answers.map((answer) => answer.feedbackId?.improvementSuggestions)),
      interview: {
        id: latestReport.interviewId._id,
        role: latestReport.interviewId.role,
        difficulty: latestReport.interviewId.difficulty,
        completedAt: latestReport.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getInterviewHistory = async (req, res, next) => {
  try {
    // Fetch all reports for the user, populating interview details
    const reports = await Report.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .populate('interviewId', 'role difficulty');

    if (!reports || reports.length === 0) {
      return sendSuccess(res, 'No interview history found', { history: [] });
    }

    const history = reports.map((report) => ({
      reportId: report._id,
      role: report.interviewId?.role || 'Custom Interview',
      difficulty: report.interviewId?.difficulty || 'N/A',
      score: report.averageScore,
      date: report.createdAt
    }));

    return sendSuccess(res, 'Interview history retrieved successfully', { history });
  } catch (error) {
    next(error);
  }
};
