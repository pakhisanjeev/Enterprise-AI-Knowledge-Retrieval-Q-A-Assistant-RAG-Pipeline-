import { AppError } from '../utils/AppError.js';

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.errors.map(err => ({
      path: err.path.join('.'),
      message: err.message
    }));
    return next(new AppError('Validation Error', 400, details));
  }
  req.body = result.data;
  next();
};
