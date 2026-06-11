import { ApiError } from '../utils/apiResponse.js';

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const response = {
    success: false,
    message: err.message || 'Internal Server Error',
    error: err.error || {}
  };

  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  if (!(err instanceof ApiError) && err.name === 'ValidationError') {
    response.message = 'MongoDB validation failed';
    response.error = err.errors;
  }

  res.status(statusCode).json(response);
};
