import { listVerificationAuditEvents, resetVerificationAuditEvents } from '../../src/repositories/verificationAuditRepository.js';
import {
  requestIdentityVerificationChallenge,
  validateIdentityVerificationChallenge
} from '../../src/services/identityVerificationService.js';
import { resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';

describe('identity verification audit integration', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
    resetVerificationAuditEvents();
  });

  test('registra eventos de solicitud y autorizacion', async () => {
    const challenge = await requestIdentityVerificationChallenge({
      accountIdentifier: 'audit@example.com',
      actionType: 'PASSWORD_CHANGE',
      ipAddress: '192.168.1.10',
      userAgent: 'jest-agent'
    });

    await expect(validateIdentityVerificationChallenge({
      challengeId: challenge.challengeId,
      code: '000000',
      ipAddress: '192.168.1.10',
      userAgent: 'jest-agent'
    })).rejects.toMatchObject({ code: 'INVALID_CODE' });

    const events = await listVerificationAuditEvents();
    expect(events.map((event) => event.eventType)).toEqual(
      expect.arrayContaining(['challenge_requested', 'challenge_rejected'])
    );
  });
});
