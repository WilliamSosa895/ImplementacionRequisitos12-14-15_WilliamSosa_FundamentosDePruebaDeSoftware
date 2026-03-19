import { recordIdentityVerificationAuditEvent } from '../../src/services/identityVerificationAuditService.js';
import { resetVerificationAuditEvents } from '../../src/repositories/verificationAuditRepository.js';

describe('identity verification audit integrity', () => {
  beforeEach(() => {
    resetVerificationAuditEvents();
  });

  test('rechaza evento de auditoria incompleto', async () => {
    await expect(
      recordIdentityVerificationAuditEvent({
        eventType: 'challenge_requested',
        actionType: 'PASSWORD_CHANGE',
        outcome: 'success',
        ipAddress: '127.0.0.1'
      })
    ).rejects.toMatchObject({ code: 'AUDIT_INTEGRITY_ERROR' });
  });
});
