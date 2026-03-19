import { EXIT_CODES } from '../exitCodes.js';

const validateConfirmInput = ({ token, newPassword, confirmPassword }) => {
  if (!token || String(token).trim().length < 20) {
    return 'Token invalido.';
  }

  if (!newPassword || String(newPassword).length < 12) {
    return 'La contrasena debe tener minimo 12 caracteres.';
  }

  if (String(newPassword) !== String(confirmPassword)) {
    return 'La confirmacion no coincide.';
  }

  return null;
};

const runResetConfirmCommand = async ({ options, api, config }) => {
  const token = options.token;
  const newPassword = options['new-password'];
  const confirmPassword = options['confirm-password'];

  const validationError = validateConfirmInput({ token, newPassword, confirmPassword });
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
    const result = await api.confirmPasswordResetCli({
      token: String(token).trim(),
      newPassword: String(newPassword),
      confirmPassword: String(confirmPassword),
      config
    });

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

export { runResetConfirmCommand };
