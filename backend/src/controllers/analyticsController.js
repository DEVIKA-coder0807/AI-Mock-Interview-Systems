import Report from '../models/Report.js';
import { sendSuccess } from '../utils/apiResponse.js';

/**
 * @desc    Get analytics overview for the current user
 * @route   GET /analytics/overview
 * @access  Private
 */
export const getAnalyticsOverview = async (req, res, next) => {
  try {
    const reports = await Report.find({ userId: req.user._id })
      .populate('interviewId', 'role')
      .sort({ createdAt: 1 });

    if (!reports || reports.length === 0) {
      return sendSuccess(res, 'No analytics available yet.', {
        totalInterviews: 0,
        averageScore: 0,
        bestScore: 0,
        latestScore: 0,
        improvementTrend: 0,
        latestRecommendation: '',
        performance: [],
        trends: [],
        activity: []
      });
    }

    const totalInterviews = reports.length;
    const latestReport = reports[totalInterviews - 1];
    
    const totalScore = reports.reduce((acc, report) => acc + report.averageScore, 0);
    const averageScore = Math.round((totalScore / totalInterviews) * 10) / 10;
    const bestScore = Math.max(...reports.map((r) => r.averageScore));
    const latestScore = latestReport.averageScore;
    const latestRecommendation = latestReport.recommendation;

    // Improvement trend: change between first and last interview score
    const firstScore = reports[0].averageScore;
    const improvementTrend = Math.round((latestScore - firstScore) * 10) / 10;

    // Calculate Skill Performance (averages for the Radar/Bar chart)
    const avgComm = reports.reduce((acc, r) => acc + (r.communicationScore || 0), 0) / totalInterviews;
    const avgTech = reports.reduce((acc, r) => acc + (r.technicalScore || 0), 0) / totalInterviews;
    const avgConf = reports.reduce((acc, r) => acc + (r.confidenceScore || 0), 0) / totalInterviews;

    const performance = [
      { name: 'Communication', value: Math.round(avgComm) },
      { name: 'Technical', value: Math.round(avgTech) },
      { name: 'Confidence', value: Math.round(avgConf) }
    ];

    // Progress Trends (last 10 sessions)
    const trends = reports.slice(-10).map(r => ({
      date: new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score: r.averageScore
    }));

    // Activity Distribution (group by role)
    const roleCounts = {};
    reports.forEach(r => {
      const role = r.interviewId?.role || 'General';
      roleCounts[role] = (roleCounts[role] || 0) + 1;
    });
    const activity = Object.keys(roleCounts).map(role => ({
      name: role,
      count: roleCounts[role]
    }));

    return sendSuccess(res, 'Analytics overview retrieved successfully', {
      totalInterviews,
      averageScore,
      bestScore,
      latestScore,
      latestRecommendation,
      improvementTrend,
      performance,
      trends,
      activity
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get interview history for the current user
 * @route   GET /analytics/history
 * @access  Private
 */
export const getInterviewHistory = async (req, res, next) => {
  try {
    const reports = await Report.find({ userId: req.user._id })
      .populate('interviewId', 'role')
      .sort({ createdAt: -1 });

    const history = reports.map(r => ({
      id: r._id,
      role: r.interviewId?.role || 'Unknown Role',
      score: r.averageScore,
      completedAt: r.createdAt
    }));

    return sendSuccess(res, 'Interview history retrieved successfully', { history });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get score trends over time for the current user
 * @route   GET /analytics/trends
 * @access  Private
 */
export const getAnalyticsTrends = async (req, res, next) => {
  try {
    const reports = await Report.find({ userId: req.user._id })
      .sort({ createdAt: 1 })
      .select('averageScore createdAt');

    if (!reports || reports.length === 0) {
      return sendSuccess(res, 'No analytics available yet.', { trends: [] });
    }

    const trends = reports.map((report) => ({
      score: report.averageScore,
      date: report.createdAt
    }));

    return sendSuccess(res, 'Analytics trends retrieved successfully', { trends });
  } catch (error) {
    next(error);
  }
};