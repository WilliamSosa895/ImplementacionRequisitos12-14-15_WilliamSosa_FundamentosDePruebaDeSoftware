import rateLimit from 'express-rate-limit';

const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 60 * 60 * 1000);
const max = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 5);

const resetRequestLimiter = rateLimit({
  windowMs,
  max,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    const email = String(req.body?.email || '').toLowerCase().trim();
    const ip = req.ip || 'unknown-ip';
    return email ? `${email}:${ip}` : ip;
  },
  message: {
    status: 'error',
    code: 'RATE_LIMITED',
    message: 'No fue posible completar la solicitud.'
  }
});

export { resetRequestLimiter };
