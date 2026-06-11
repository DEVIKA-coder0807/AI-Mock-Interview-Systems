import reportService from '../services/reportService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const getReportById = async (req, res, next) => {
  try {
    const report = await reportService.getReportById(req.params.id);
    return sendSuccess(res, 'Interview report retrieved successfully', { report });
  } catch (error) {
    next(error);
  }
};
