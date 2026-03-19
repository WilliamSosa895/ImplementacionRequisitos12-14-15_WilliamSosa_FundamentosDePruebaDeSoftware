import { EXIT_CODES } from '../exitCodes.js';

const validateEmail = (email) => {
  const value = String(email || '').trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value) {
    return 'El correo es obligatorio.';
  }
  if (!regex.test(value)) {
    return 'Correo invalido.';
  }
  return null;
};

const runResetRequestCommand = async ({ options, api, config }) => {
  const email = options.email;
  const validationError = validateEmail(email);

  if (validationError) {
    return {
      exitCode: EXIT_CODES.VALIDATION_ERROR,
      payload: {
        status: 'error',
        code: 'VALIDATION_ERROR',
        message: validationError
      }
    };
  }

  try {
    const result = await api.requestPasswordResetCli({ email: String(email).trim(), config });
    return {
      exitCode: EXIT_CODES.SUCCESS,
      payload: result
    };
  } catch (error) {
    return {
      exitCode: EXIT_CODES.API_ERROR,
      payload: {
        status: 'error',
        code: error?.code || 'API_ERROR',
        message: error?.message || 'No fue posible completar la solicitud.'
      }
    };
  }
};

export { runResetRequestCommand };
