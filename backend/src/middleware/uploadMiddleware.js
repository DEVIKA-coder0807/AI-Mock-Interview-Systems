import multer from 'multer';
import { ApiError } from '../utils/apiResponse.js';

const storage = multer.memoryStorage();

const allowedResumeTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
]);

const allowedResumeExtensions = /\.(pdf|docx)$/i;

const resumeFileFilter = (req, file, cb) => {
  if (allowedResumeTypes.has(file.mimetype) || allowedResumeExtensions.test(file.originalname || '')) {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'Only PDF or DOCX resumes are accepted'), false);
  }
};

export const resumeUpload = multer({
  storage,
  fileFilter: resumeFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});
