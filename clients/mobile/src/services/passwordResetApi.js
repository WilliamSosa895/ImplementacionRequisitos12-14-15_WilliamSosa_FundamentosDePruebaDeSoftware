import { apiPost } from '../../../shared/src/httpClient.js';
import { loadMobileConfig } from '../config.js';

const requestPasswordResetMobile = async (email, config = loadMobileConfig()) =>
  apiPost({
    apiBaseUrl: config.apiBaseUrl,
    timeoutMs: config.timeoutMs,
    path: '/auth/password-reset/request',
    payload: { email }
  });

const confirmPasswordResetMobile = async (
  token,
  newPassword,
  confirmPassword,
  config = loadMobileConfig()
) =>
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

export { requestPasswordResetMobile, confirmPasswordResetMobile };
