import {
  createChallenge,
  findChallengeById,
  updateChallengeById,
  createSensitiveActionRequest,
  updateSensitiveActionRequestByChallengeId
} from '../repositories/identityVerificationRepository.js';
import {
  generateVerificationCode,
  hashVerificationCode,
  isVerificationCodeMatch
} from './verificationCodeService.js';
import {
  assertCanRequestVerificationChallenge,
  registerVerificationChallengeRequest
} from './verificationRateLimitService.js';
import { ensureNotLocked, registerFailedAttempt, LOCK_WINDOW_MS } from './verificationAttemptsService.js';
import { sendIdentityVerificationCode } from './identityVerificationNotificationService.js';
import { runWithControlledRetry } from './identityVerificationRetryService.js';
import { recordIdentityVerificationAuditEvent } from './identityVerificationAuditService.js';
import { registerIdentityVerificationValidationMetric } from './identityVerificationMetricsService.js';
import { buildIdentityVerificationError } from './identityVerificationErrors.js';

const CHALLENGE_TTL_SECONDS = 15 * 60;

const buildCommonAudit = ({ actionType, challengeId, ipAddress, userAgent }) => ({
  actionType,
  challengeId,
  ipAddress: ipAddress || 'unknown',
  userAgent: userAgent || 'unknown'
});

const requestIdentityVerificationChallenge = async ({
  accountIdentifier,
  actionType,
  channel = 'EMAIL',
  ipAddress,
  userAgent,
  now = new Date()
}) => {
  await assertCanRequestVerificationChallenge({ accountIdentifier, ipAddress, now });

  const code = generateVerificationCode();
  const challenge = await createChallenge({
    accountIdentifier,
    actionType,
    channel,
    codeHash: hashVerificationCode(code),
    expiresAt: new Date(now.getTime() + CHALLENGE_TTL_SECONDS * 1000).toISOString(),
    requestIp: ipAddress,
    requestUserAgent: userAgent
  });

  const actionRequest = await createSensitiveActionRequest({
    challengeId: challenge.id,
    actionType,
    status: 'pending'
  });

  await registerVerificationChallengeRequest({ accountIdentifier, ipAddress, now });

  const delivery = await runWithControlledRetry(
    () => sendIdentityVerificationCode({ accountIdentifier, code, actionType }),
    {
      retries: 1,
      shouldRetry: (error) => error?.code === 'DELIVERY_TEMPORARY_FAILURE'
    }
  );

  await recordIdentityVerificationAuditEvent({
    ...buildCommonAudit({ actionType, challengeId: challenge.id, ipAddress, userAgent }),
    actionRequestId: actionRequest.id,
    eventType: 'challenge_requested',
    outcome: 'success',
    reasonCode: 'CHALLENGE_CREATED'
  });

  const response = {
    status: 'pending_verification',
    challengeId: challenge.id,
    expiresInSeconds: CHALLENGE_TTL_SECONDS,
    message: 'Se envio un codigo temporal al medio registrado para validar tu identidad.'
  };

  if (delivery?.previewCode) {
    response.previewCode = delivery.previewCode;
  }

  return response;
};

const validateIdentityVerificationChallenge = async ({
  challengeId,
  code,
  ipAddress,
  userAgent,
  now = new Date()
}) => {
  const challenge = await findChallengeById(challengeId);
  if (!challenge) {
    throw buildIdentityVerificationError('INVALID_CODE');
  }

  ensureNotLocked(challenge, now);

  if (challenge.usedAt) {
    throw buildIdentityVerificationError('CODE_ALREADY_USED');
  }

  if (new Date(challenge.expiresAt) <= now) {
    throw buildIdentityVerificationError('CODE_EXPIRED');
  }

  if (!isVerificationCodeMatch(code, challenge.codeHash)) {
    const attemptResult = registerFailedAttempt(challenge, now);
    await updateChallengeById(challenge.id, {
      failedAttempts: attemptResult.failedAttempts,
      blockedAt: attemptResult.blockedAt
    });

    await recordIdentityVerificationAuditEvent({
      ...buildCommonAudit({
        actionType: challenge.actionType,
        challengeId: challenge.id,
        ipAddress,
        userAgent
      }),
      eventType: 'challenge_rejected',
      outcome: 'failure',
      reasonCode: attemptResult.reachedLimit ? 'ATTEMPTS_EXCEEDED' : 'INVALID_CODE'
    });

    if (attemptResult.reachedLimit) {
      throw buildIdentityVerificationError('ATTEMPTS_EXCEEDED', {
        retryAfterSeconds: Math.ceil(LOCK_WINDOW_MS / 1000)
      });
    }

    throw buildIdentityVerificationError('INVALID_CODE');
  }

  await updateChallengeById(challenge.id, {
    usedAt: now.toISOString(),
    failedAttempts: challenge.failedAttempts
  });

  await updateSensitiveActionRequestByChallengeId(challenge.id, {
    status: 'authorized',
    reasonCode: 'IDENTITY_VERIFIED',
    resolvedAt: now.toISOString()
  });

  await recordIdentityVerificationAuditEvent({
    ...buildCommonAudit({
      actionType: challenge.actionType,
      challengeId: challenge.id,
      ipAddress,
      userAgent
    }),
    eventType: 'action_authorized',
    outcome: 'success',
    reasonCode: 'CODE_VALID'
  });

  registerIdentityVerificationValidationMetric({
    firstAttempt: Number(challenge.failedAttempts || 0) === 0,
    success: true
  });

  return {
    status: 'identity_verified',
    actionType: challenge.actionType,
    message: 'Identidad validada. La accion sensible fue autorizada.'
  };
};

export {
  CHALLENGE_TTL_SECONDS,
  requestIdentityVerificationChallenge,
  validateIdentityVerificationChallenge
};