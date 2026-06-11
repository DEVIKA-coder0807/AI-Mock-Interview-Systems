export class ApiError extends Error {
  constructor(statusCode = 500, message = 'Server Error', error = {}) {
    super(message);
    this.statusCode = statusCode;
    this.error = error;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const sendSuccess = (res, message = '', data = {}, statusCode = 200) => {
  return res.status(statusCode).json({ success: true, message, data });
};

export const sendError = (res, statusCode = 500, message = 'Server Error', error = {}) => {
  return res.status(statusCode).json({ success: false, message, error });
};
