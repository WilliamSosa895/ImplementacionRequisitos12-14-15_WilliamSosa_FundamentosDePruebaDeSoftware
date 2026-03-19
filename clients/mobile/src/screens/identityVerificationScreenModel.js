const buildIdentityVerificationMessage = ({ code, message, nextAction }) => {
  if (code === 'ATTEMPTS_EXCEEDED') {
    return {
      category: 'locked',
      message,
      nextAction: nextAction || 'Espera 15 minutos antes de reintentar.'
    };
  }

  if (code === 'RATE_LIMIT_EXCEEDED') {
    return {
      category: 'rate-limited',
      message,
      nextAction: nextAction || 'Espera unos minutos e intenta nuevamente.'
    };
  }

  if (code === 'INVALID_CODE' || code === 'CODE_EXPIRED' || code === 'CODE_ALREADY_USED') {
    return {
      category: 'validation-error',
      message,
      nextAction: nextAction || 'Solicita un nuevo codigo o verifica el actual.'
    };
  }

  return {
    category: 'error',
    message: message || 'No fue posible completar la solicitud.',
    nextAction: nextAction || 'Intenta nuevamente en unos minutos.'
  };
};

export { buildIdentityVerificationMessage };
