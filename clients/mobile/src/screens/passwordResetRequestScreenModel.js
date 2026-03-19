import { requestPasswordResetMobile } from '../services/passwordResetApi.js';
import { validateEmail } from '../validators/passwordResetValidators.js';

const submitPasswordResetRequest = async (email) => {
  const validationError = validateEmail(email);
  if (validationError) {
    return {
      ok: false,
      status: 'validation-error',
      message: validationError
    };
  }

  try {
    const response = await requestPasswordResetMobile(String(email).trim());
    return {
      ok: true,
      status: response.status,
      message: response.message
    };
  } catch (error) {
    if (error?.code === 'RATE_LIMITED') {
      return {
        ok: false,
        status: 'rate-limited',
        message: 'Se alcanzo el limite de intentos. Intenta mas tarde.'
      };
    }

    return {
      ok: true,
      status: 'accepted',
      message: 'Si el correo corresponde a una cuenta activa, recibiras instrucciones.'
    };
  }
};

export { submitPasswordResetRequest };
