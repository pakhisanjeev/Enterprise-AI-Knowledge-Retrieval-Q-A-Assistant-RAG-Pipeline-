import { AppError } from '../utils/AppError.js';

export const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  console.error(err);

  if (!(err instanceof AppError)) {
    error = new AppError('Internal Server Error', 500);
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: {
      status: error.statusCode || 500,
      message: error.message,
      details: error.details || null,
    },
  });
};
