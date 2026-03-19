import { validationResult } from 'express-validator';

const validateRequest = (req, _res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new Error('Datos de entrada inválidos.');
    error.statusCode = 400;
    error.code = 'VALIDATION_ERROR';
    error.details = errors.array();
    return next(error);
  }
  return next();
};

export { validateRequest };
