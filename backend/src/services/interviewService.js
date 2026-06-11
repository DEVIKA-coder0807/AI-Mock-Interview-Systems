import Interview from '../models/Interview.js';
import Question from '../models/Question.js';
import Answer from '../models/Answer.js';
import Feedback from '../models/Feedback.js';
import Resume from '../models/Resume.js';
import reportService from './reportService.js';
import aiService from './aiService.js';
import { ApiError } from '../utils/apiResponse.js';

const createInterview = async ({ userId, role, difficulty, questionCount = 6, customRole,topic }) => {
  if (!role || !difficulty) {
    throw new ApiError(400, 'Interview role and difficulty are required');
  }

  const count = Number(questionCount) > 0 ? Number(questionCount) : 6;
  const latestResume = await Resume.findOne({ userId }).sort({ createdAt: -1 }).select('skills');
  const resumeSkills = latestResume?.skills || [];
  const interviewRole = customRole?.trim() || role;
  const aiQuestions = await aiService.createInterviewQuestions({
    role,
    difficulty,
    customRole,
    questionCount: count,
    resumeSkills,
    topic
  });
  const interview = await Interview.create({
    userId,
    role: interviewRole,
    difficulty,
    questionCount: count,
    status: 'generated'
  });

  const questionDocs = await Question.create(
    aiQuestions.map((question) => ({
      interviewId: interview._id,
      prompt: question.prompt,
      topic: question.topic,
      questionType: question.questionType,
      difficulty: question.difficulty || difficulty,
      role: question.role || interviewRole
    }))
  );

  interview.questionIds = questionDocs.map((question) => question._id);
  await interview.save();

  return { ...interview.toObject(), questions: questionDocs };
};

const getInterviewById = async (interviewId) => {
  const interview = await Interview.findById(interviewId).populate('questionIds');
  if (!interview) {
    throw new ApiError(404, 'Interview not found');
  }
  return interview;
};

const submitAnswer = async ({ userId, interviewId, questionId, userAnswer, answerType }) => {
  if (!userAnswer || !answerType) {
    throw new ApiError(400, 'Answer text and answer type are required');
  }

  const interview = await Interview.findById(interviewId);
  if (!interview) {
    throw new ApiError(404, 'Interview not found');
  }

  if (!interview.questionIds.find((id) => id.toString() === questionId)) {
    throw new ApiError(400, 'The provided question does not belong to the interview');
  }

  let answer = await Answer.findOne({ interviewId, questionId, userId });
  if (!answer) {
    answer = await Answer.create({
      interviewId,
      questionId,
      userId,
      userAnswer,
      answerType
    });
  } else {
    answer.userAnswer = userAnswer;
    answer.answerType = answerType;
    answer.feedbackId = undefined;
    await answer.save();
  }

  const question = await Question.findById(questionId);
  if (!question) {
    throw new ApiError(404, 'Question not found');
  }

  const feedbackPayload = await aiService.generateAnswerFeedback({
    question: question.prompt,
    answer: userAnswer,
    role: interview.role,
    difficulty: interview.difficulty
  });

  const feedbackData = {
    answerId: answer._id,
    score: feedbackPayload.score,
    technicalKnowledge: feedbackPayload.technicalKnowledge,
    communicationClarity: feedbackPayload.communicationClarity,
    confidenceScore: feedbackPayload.confidenceScore,
    strengths: feedbackPayload.strengths,
    weaknesses: feedbackPayload.weaknesses,
    improvementSuggestions: feedbackPayload.improvementSuggestions,
    confidenceLevel: feedbackPayload.confidenceLevel
  };

  let feedback;
  if (answer.feedbackId) {
    feedback = await Feedback.findByIdAndUpdate(answer.feedbackId, feedbackData, { new: true });
  } else {
    feedback = await Feedback.create(feedbackData);
  }

  answer.feedbackId = feedback._id;
  await answer.save();

  const answerCount = await Answer.countDocuments({ interviewId, userId });
  interview.status = answerCount >= interview.questionCount ? 'completed' : 'in_progress';

  if (interview.status === 'completed' && !interview.completedAt) {
    interview.completedAt = new Date();
  }

  await interview.save();

  if (interview.status === 'completed') {
    await reportService.createReportIfComplete(interviewId);
  }

  return {
    answer,
    interviewStatus: interview.status,
    answeredCount: answerCount,
    questionCount: interview.questionCount
  };
};

export default {
  createInterview,
  getInterviewById,
  submitAnswer
};
