import { buildIdentityVerificationError } from './identityVerificationErrors.js';

const LOCK_WINDOW_MS = 15 * 60 * 1000;

const getLockUntil = (challenge) => {
  if (!challenge.blockedAt) {
    return null;
  }
  return new Date(new Date(challenge.blockedAt).getTime() + LOCK_WINDOW_MS);
};

const ensureNotLocked = (challenge, now = new Date()) => {
  const lockUntil = getLockUntil(challenge);
  if (!lockUntil) {
    return;
  }

  if (now < lockUntil) {
    const retryAfterSeconds = Math.max(1, Math.ceil((lockUntil.getTime() - now.getTime()) / 1000));
    throw buildIdentityVerificationError('ATTEMPTS_EXCEEDED', { retryAfterSeconds });
  }
};

const registerFailedAttempt = (challenge, now = new Date()) => {
  const failedAttempts = Number(challenge.failedAttempts || 0) + 1;
  const maxAttempts = Number(challenge.maxAttempts || 5);

  if (failedAttempts >= maxAttempts) {
    return {
      failedAttempts,
      blockedAt: now.toISOString(),
      reachedLimit: true
    };
  }

  return {
    failedAttempts,
    blockedAt: null,
    reachedLimit: false
  };
};

export { LOCK_WINDOW_MS, ensureNotLocked, registerFailedAttempt };