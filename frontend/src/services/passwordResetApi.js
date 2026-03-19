import { apiPost } from './apiClient.js';

const requestPasswordReset = (email) => apiPost('/auth/password-reset/request', { email });

const confirmPasswordReset = (
  token,
  newPassword,
  confirmPassword,
  verificationChallengeId,
  verificationCode
) =>
  apiPost('/auth/password-reset/confirm', {
    token,
    newPassword,
    confirmPassword,
    verificationChallengeId,
    verificationCode
  });

export { requestPasswordReset, confirmPasswordReset };
