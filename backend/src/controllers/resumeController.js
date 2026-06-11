import resumeService from '../services/resumeService.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';

export const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new ApiError(400, 'Resume file is required');
    }

    const resume = await resumeService.uploadResume(req.user._id, req.file, req.body?.targetRole || req.user?.role || '');
    return sendSuccess(res, 'Resume uploaded successfully', { resume }, 201);
  } catch (error) {
    next(error);
  }
};

export const getLatestResumeAnalysis = async (req, res, next) => {
  try {
    const resume = await resumeService.getLatestResume(req.user._id);
    if (!resume) {
      return sendSuccess(res, 'No resume found', { resume: null });
    }
    return sendSuccess(res, 'Latest resume analysis retrieved', { resume });
  } catch (error) {
    next(error);
  }
};
