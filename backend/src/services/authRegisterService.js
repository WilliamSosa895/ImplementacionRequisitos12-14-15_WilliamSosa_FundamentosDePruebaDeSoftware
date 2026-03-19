import { withTransaction } from '../repositories/db.js';
import { createUser, findUserByEmail } from '../repositories/authRegisterRepository.js';
import { sanitizeRegisterPayload } from '../validators/authRegisterValidator.js';
import { hashRegisterPassword } from './registerPasswordHashService.js';
import { REGISTER_MESSAGES } from './registerMessages.js';

const buildConflictError = () => {
  const error = new Error(REGISTER_MESSAGES.emailExists);
  error.statusCode = 409;
  error.code = 'EMAIL_ALREADY_EXISTS';
  return error;
};

const mapRegisterError = (error) => {
  if (error?.code === '23505') {
    return buildConflictError();
  }

  return error;
};

const registerUser = async (payload) => {
  const { email, password } = sanitizeRegisterPayload(payload);

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw buildConflictError();
  }

  const passwordHash = await hashRegisterPassword(password);

  try {
    await withTransaction(async (client) => {
      await createUser(client, { email, passwordHash });
    });
  } catch (error) {
    throw mapRegisterError(error);
  }

  return {
    message: REGISTER_MESSAGES.success
  };
};

export { registerUser };
