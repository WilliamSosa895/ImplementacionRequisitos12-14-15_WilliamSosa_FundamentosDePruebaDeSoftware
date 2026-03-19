import { EXIT_CODES } from '../exitCodes.js';

const runVerifyRequestCommand = async ({ options, api, config }) => {
  const accountIdentifier = String(options.account || options.email || '').trim();
  const actionType = String(options.action || 'PASSWORD_CHANGE').trim();

  if (!accountIdentifier) {
    return {
      exitCode: EXIT_CODES.VALIDATION_ERROR,
      payload: {
        status: 'error',
        code: 'VALIDATION_ERROR',
        message: 'La cuenta es obligatoria.'
      }
    };
  }

  try {
    const result = await api.requestIdentityVerificationCli({ accountIdentifier, actionType, config });
    return {
      exitCode: EXIT_CODES.SUCCESS,
      payload: result
    };
  } catch (error) {
    return {
      exitCode: EXIT_CODES.API_ERROR,
      payload: {
        status: 'error',
        code: error?.code || 'API_ERROR',
        message: error?.message || 'No fue posible completar la solicitud.'
      }
    };
  }
};

const runVerifyConfirmCommand = async ({ options, api, config }) => {
  const challengeId = String(options.challenge || '').trim();
  const code = String(options.code || '').trim();

  if (!challengeId || !code || code.length !== 6) {
    return {
      exitCode: EXIT_CODES.VALIDATION_ERROR,
      payload: {
        status: 'error',
        code: 'VALIDATION_ERROR',
        message: 'Se requieren challenge y code de 6 digitos.'
      }
    };
  }

  try {
    const result = await api.confirmIdentityVerificationCli({ challengeId, code, config });
    return {
      exitCode: EXIT_CODES.SUCCESS,
      payload: result
    };
  } catch (error) {
    return {
      exitCode: EXIT_CODES.API_ERROR,
      payload: {
        status: 'error',
        code: error?.code || 'API_ERROR',
        message: error?.message || 'No fue posible completar la solicitud.'
      }
    };
  }
};

export { runVerifyRequestCommand, runVerifyConfirmCommand };
