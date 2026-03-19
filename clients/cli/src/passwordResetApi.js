import { apiPost } from '../../shared/src/httpClient.js';

const requestPasswordResetCli = async ({ email, config }) =>
  apiPost({
    apiBaseUrl: config.apiBaseUrl,
    timeoutMs: config.timeoutMs,
    path: '/auth/password-reset/request',
    payload: { email }
  });

const confirmPasswordResetCli = async ({ token, newPassword, confirmPassword, config }) =>
  apiPost({
    apiBaseUrl: config.apiBaseUrl,
    timeoutMs: config.timeoutMs,
    path: '/auth/password-reset/confirm',
    payload: {
      token,
      newPassword,
      confirmPassword
    }
  });

export { requestPasswordResetCli, confirmPasswordResetCli };
