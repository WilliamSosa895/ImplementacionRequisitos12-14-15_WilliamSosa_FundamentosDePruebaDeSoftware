import { confirmPasswordResetMobile } from '../services/passwordResetApi.js';
import {
  validatePasswordPolicy,
  validatePasswordConfirmation
} from '../validators/passwordResetValidators.js';

const submitPasswordResetConfirm = async ({ token, newPassword, confirmPassword }) => {
  const policyError = validatePasswordPolicy(newPassword);
  if (policyError) {
    return {
      ok: false,
      status: 'validation-error',
      message: policyError
    };
  }

  const confirmationError = validatePasswordConfirmation(newPassword, confirmPassword);
  if (confirmationError) {
    return {
      ok: false,
      status: 'validation-error',
      message: confirmationError
    };
  }

  try {
    const response = await confirmPasswordResetMobile(token, newPassword, confirmPassword);
    return {
      ok: true,
      status: response.status,
      message: response.message
    };
  } catch (error) {
    return {
      ok: false,
      status: 'error',
      code: error?.code || 'API_ERROR',
      message: error?.message || 'No fue posible completar la solicitud.'
    };
  }
};

export { submitPasswordResetConfirm };
