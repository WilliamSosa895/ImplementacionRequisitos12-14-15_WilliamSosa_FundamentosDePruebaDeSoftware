import { REGISTER_MESSAGES } from '../services/registerMessages.js';

const handleRegisterError = (error, next) => {
  if (error?.statusCode) {
    return next(error);
  }

  const safeError = new Error(REGISTER_MESSAGES.genericError);
  safeError.statusCode = 500;
  safeError.code = 'REGISTER_FAILED';
  return next(safeError);
};

export { handleRegisterError };
