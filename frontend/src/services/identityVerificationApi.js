import { apiPost } from './apiClient.js';

const requestIdentityVerificationChallenge = ({ accountIdentifier, actionType, channel = 'EMAIL' }) =>
  apiPost('/auth/identity-verification/challenges', {
    accountIdentifier,
    actionType,
    channel
  });

const validateIdentityVerificationCode = ({ challengeId, code }) =>
  apiPost('/auth/identity-verification/validate', {
    challengeId,
    code
  });

const mapIdentityVerificationError = (error) => {
  const code = error?.code || 'API_ERROR';

  if (code === 'INVALID_CODE') {
    return {
      code,
      category: 'validation-error',
      message: 'El codigo ingresado no es valido.',
      nextAction: 'Verifica el codigo e intenta nuevamente.'
    };
  }

  if (code === 'CODE_EXPIRED' || code === 'CODE_ALREADY_USED') {
    return {
      code,
      category: 'validation-error',
      message: 'El codigo no pudo validarse.',
      nextAction: 'Solicita un nuevo codigo de verificacion.'
    };
  }

  if (code === 'ATTEMPTS_EXCEEDED') {
    return {
      code,
      category: 'locked',
      message: 'Excediste el numero de intentos permitidos.',
      nextAction: 'Espera 15 minutos antes de reintentar.'
    };
  }

  if (code === 'RATE_LIMIT_EXCEEDED') {
    return {
      code,
      category: 'rate-limited',
      message: 'No fue posible generar un nuevo codigo por el momento.',
      nextAction: 'Espera unos minutos e intenta nuevamente.'
    };
  }

  return {
    code,
    category: 'error',
    message: error?.message || 'No fue posible completar la solicitud.',
    nextAction: error?.nextAction || 'Intenta nuevamente en unos minutos.'
  };
};

export {
  requestIdentityVerificationChallenge,
  validateIdentityVerificationCode,
  mapIdentityVerificationError
};