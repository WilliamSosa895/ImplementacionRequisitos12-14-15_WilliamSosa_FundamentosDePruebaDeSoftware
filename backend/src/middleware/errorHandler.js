function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = statusCode >= 500 ? 'No fue posible completar la solicitud.' : err.message;

  const payload = {
    status: 'error',
    code,
    message
  };

  if (err.nextAction) {
    payload.nextAction = err.nextAction;
  }

  if (typeof err.retryAfterSeconds === 'number') {
    payload.retryAfterSeconds = err.retryAfterSeconds;
  }

  if (err.challengeId) {
    payload.challengeId = err.challengeId;
  }

  if (typeof err.expiresInSeconds === 'number') {
    payload.expiresInSeconds = err.expiresInSeconds;
  }

  res.status(statusCode).json(payload);
}

export { errorHandler };
