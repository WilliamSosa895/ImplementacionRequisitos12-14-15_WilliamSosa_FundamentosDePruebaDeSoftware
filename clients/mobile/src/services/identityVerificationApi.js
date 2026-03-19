import { apiPost } from '../../../shared/src/httpClient.js';
import { loadMobileConfig } from '../config.js';

const requestIdentityVerificationChallengeMobile = async (
  { accountIdentifier, actionType, channel = 'EMAIL' },
  config = loadMobileConfig()
) =>
  apiPost({
    apiBaseUrl: config.apiBaseUrl,
    timeoutMs: config.timeoutMs,
    path: '/auth/identity-verification/challenges',
    payload: { accountIdentifier, actionType, channel }
  });

const validateIdentityVerificationCodeMobile = async (
  { challengeId, code },
  config = loadMobileConfig()
) =>
  apiPost({
    apiBaseUrl: config.apiBaseUrl,
    timeoutMs: config.timeoutMs,
    path: '/auth/identity-verification/validate',
    payload: { challengeId, code }
  });

export {
  requestIdentityVerificationChallengeMobile,
  validateIdentityVerificationCodeMobile
};
