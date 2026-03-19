const ERROR_CATALOG = {
  VALIDATION_ERROR: {
    statusCode: 400,
    message: 'Datos de entrada invalidos.',
    nextAction: 'Revisa los campos e intenta nuevamente.'
  },
  INVALID_CODE: {
    statusCode: 400,
    message: 'El codigo no pudo validarse.',
    nextAction: 'Verifica el codigo e intenta nuevamente.'
  },
  CODE_EXPIRED: {
    statusCode: 400,
    message: 'El codigo no pudo validarse.',
    nextAction: 'Solicita un nuevo codigo de verificacion.'
  },
  CODE_ALREADY_USED: {
    statusCode: 400,
    message: 'El codigo no pudo validarse.',
    nextAction: 'Solicita un nuevo codigo de verificacion.'
  },
  ATTEMPTS_EXCEEDED: {
    statusCode: 429,
    message: 'Excediste el numero de intentos permitidos.',
    nextAction: 'Espera 15 minutos antes de reintentar.'
  },
  RATE_LIMIT_EXCEEDED: {
    statusCode: 429,
    message: 'No fue posible generar un nuevo codigo por el momento.',
    nextAction: 'Espera unos minutos e intenta nuevamente.'
  },
  DELIVERY_TEMPORARY_FAILURE: {
    statusCode: 503,
    message: 'No fue posible enviar el codigo temporal.',
    nextAction: 'Reintenta la solicitud de verificacion.'
  },
  AUDIT_INTEGRITY_ERROR: {
    statusCode: 500,
    message: 'No fue posible completar la solicitud.',
    nextAction: 'Intenta nuevamente en unos minutos.'
  }
};

const buildIdentityVerificationError = (code, overrides = {}) => {
  const catalogItem = ERROR_CATALOG[code] || {
    statusCode: 500,
    message: 'No fue posible completar la solicitud.',
    nextAction: 'Intenta nuevamente en unos minutos.'
  };

  const error = new Error(overrides.message || catalogItem.message);
  error.code = code;
  error.statusCode = overrides.statusCode || catalogItem.statusCode;
  error.nextAction = overrides.nextAction || catalogItem.nextAction;
  if (typeof overrides.retryAfterSeconds === 'number') {
    error.retryAfterSeconds = overrides.retryAfterSeconds;
  }
  return error;
};

export { ERROR_CATALOG, buildIdentityVerificationError };