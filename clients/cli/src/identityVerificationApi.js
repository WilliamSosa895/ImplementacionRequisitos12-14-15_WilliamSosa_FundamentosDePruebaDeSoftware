import { apiPost } from '../../shared/src/httpClient.js';

const requestIdentityVerificationCli = async ({ accountIdentifier, actionType, channel = 'EMAIL', config }) =>
  apiPost({
    apiBaseUrl: config.apiBaseUrl,
    timeoutMs: config.timeoutMs,
    path: '/auth/identity-verification/challenges',
    payload: { accountIdentifier, actionType, channel }
  });

const confirmIdentityVerificationCli = async ({ challengeId, code, config }) =>
  apiPost({
    apiBaseUrl: config.apiBaseUrl,
    timeoutMs: config.timeoutMs,
    path: '/auth/identity-verification/validate',
    payload: { challengeId, code }
  });

export { requestIdentityVerificationCli, confirmIdentityVerificationCli };
