import { getActiveWindow, upsertWindowCount } from '../repositories/verificationRateLimitRepository.js';
import { buildIdentityVerificationError } from './identityVerificationErrors.js';

const MAX_REQUESTS_PER_HOUR = 5;

const assertCanRequestVerificationChallenge = async ({ accountIdentifier, ipAddress, now = new Date() }) => {
  const accountWindow = await getActiveWindow({
    scopeType: 'ACCOUNT',
    scopeKey: accountIdentifier,
    now
  });
  const ipWindow = await getActiveWindow({
    scopeType: 'IP',
    scopeKey: ipAddress,
    now
  });

  if ((accountWindow?.requestCount || 0) >= MAX_REQUESTS_PER_HOUR || (ipWindow?.requestCount || 0) >= MAX_REQUESTS_PER_HOUR) {
    const retryAt = [accountWindow?.windowEnd, ipWindow?.windowEnd]
      .filter(Boolean)
      .map((value) => new Date(value).getTime())
      .sort((a, b) => a - b)[0];

    const retryAfterSeconds = retryAt
      ? Math.max(1, Math.ceil((retryAt - now.getTime()) / 1000))
      : 3600;

    throw buildIdentityVerificationError('RATE_LIMIT_EXCEEDED', { retryAfterSeconds });
  }
};

const registerVerificationChallengeRequest = async ({ accountIdentifier, ipAddress, now = new Date() }) => {
  await upsertWindowCount({
    scopeType: 'ACCOUNT',
    scopeKey: accountIdentifier,
    now
  });
  await upsertWindowCount({
    scopeType: 'IP',
    scopeKey: ipAddress,
    now
  });
};

export {
  MAX_REQUESTS_PER_HOUR,
  assertCanRequestVerificationChallenge,
  registerVerificationChallengeRequest
};