import { withTransaction } from '../repositories/db.js';
import {
  consumeValidToken,
  findValidToken,
  revokeAllActiveTokensByUser
} from '../repositories/passwordResetTokenRepository.js';
import { findActiveUserById, updateUserPassword } from '../repositories/usersRepository.js';
import { insertAuditEvent } from '../repositories/auditLogRepository.js';
import { findChallengeById } from '../repositories/identityVerificationRepository.js';
import { hashToken } from './tokenCryptoService.js';
import { hashPassword } from './passwordHashService.js';
import { invalidateSessions } from './sessionInvalidationService.js';
import {
  requestIdentityVerificationChallenge,
  validateIdentityVerificationChallenge
} from './identityVerificationService.js';

const buildPasswordResetError = (code, message, statusCode, extras = {}) => {
  const error = new Error(message);
  error.code = code;
  error.statusCode = statusCode;
  if (extras.nextAction) {
    error.nextAction = extras.nextAction;
  }
  if (extras.challengeId) {
    error.challengeId = extras.challengeId;
  }
  if (typeof extras.expiresInSeconds === 'number') {
    error.expiresInSeconds = extras.expiresInSeconds;
  }
  return error;
};

const confirmPasswordReset = async ({
  token,
  newPassword,
  ipAddress,
  userAgent,
  verificationChallengeId,
  verificationCode
}) => {
  const tokenHash = hashToken(token);

  const validToken = await withTransaction(async (client) => findValidToken(client, tokenHash));

  if (!validToken) {
    const error = new Error('No fue posible completar la solicitud.');
    error.statusCode = 400;
    error.code = 'INVALID_TOKEN';
    throw error;
  }

  const user = await findActiveUserById(validToken.user_id);

  if (!user) {
    const error = new Error('No fue posible completar la solicitud.');
    error.statusCode = 400;
    error.code = 'INVALID_TOKEN';
    throw error;
  }

  if (!verificationChallengeId || !verificationCode) {
    const challenge = await requestIdentityVerificationChallenge({
      accountIdentifier: user.email,
      actionType: 'PASSWORD_RESET_CONFIRM',
      ipAddress,
      userAgent
    });

    throw buildPasswordResetError(
      'IDENTITY_VERIFICATION_REQUIRED',
      'Se requiere validar tu identidad antes de cambiar la contrasena.',
      428,
      {
        nextAction: 'Ingresa el codigo temporal enviado a tu correo para continuar.',
        challengeId: challenge.challengeId,
        expiresInSeconds: challenge.expiresInSeconds
      }
    );
  }

  const challenge = await findChallengeById(verificationChallengeId);

  if (!challenge || challenge.accountIdentifier !== user.email || challenge.actionType !== 'PASSWORD_RESET_CONFIRM') {
    throw buildPasswordResetError(
      'IDENTITY_VERIFICATION_CONTEXT_INVALID',
      'El contexto de verificacion no coincide con la solicitud de cambio de contrasena.',
      400,
      {
        nextAction: 'Solicita un nuevo codigo de verificacion e intenta nuevamente.'
      }
    );
  }

  await validateIdentityVerificationChallenge({
    challengeId: verificationChallengeId,
    code: verificationCode,
    ipAddress,
    userAgent
  });

  return withTransaction(async (client) => {
    const consumedToken = await consumeValidToken(client, tokenHash);

    if (!consumedToken) {
      await insertAuditEvent(client, {
        eventType: 'reset_confirm',
        accountReference: null,
        ipAddress,
        userAgent,
        outcome: 'failure',
        reasonCode: 'INVALID_OR_EXPIRED_OR_USED_TOKEN'
      });

      const error = new Error('No fue posible completar la solicitud.');
      error.statusCode = 400;
      error.code = 'INVALID_TOKEN';
      throw error;
    }

    const passwordHash = await hashPassword(newPassword);
    await updateUserPassword(client, consumedToken.user_id, passwordHash);

    await invalidateSessions(client, consumedToken.user_id);
    await revokeAllActiveTokensByUser(client, consumedToken.user_id);

    await insertAuditEvent(client, {
      eventType: 'password_reset_success',
      userId: consumedToken.user_id,
      accountReference: null,
      ipAddress,
      userAgent,
      outcome: 'success',
      reasonCode: 'PASSWORD_UPDATED'
    });

    return {
      status: 'success',
      message: 'Tu contraseña fue actualizada correctamente.'
    };
  });
};

export { confirmPasswordReset };
