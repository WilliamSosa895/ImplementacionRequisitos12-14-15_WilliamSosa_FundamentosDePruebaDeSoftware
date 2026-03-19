import { requestIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';
import { resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { resetVerificationRateLimitWindows } from '../../src/repositories/verificationRateLimitRepository.js';

describe('identity verification rate limit by ip', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
    resetVerificationRateLimitWindows();
  });

  test('rechaza sexta solicitud en la misma hora por IP', async () => {
    const baseNow = new Date('2026-01-01T09:00:00.000Z');

    for (let index = 0; index < 5; index += 1) {
      await requestIdentityVerificationChallenge({
        accountIdentifier: `user${index}@example.com`,
        actionType: 'PASSWORD_CHANGE',
        ipAddress: '10.1.1.10',
        now: new Date(baseNow.getTime() + index * 1000)
      });
    }

    await expect(
      requestIdentityVerificationChallenge({
        accountIdentifier: 'other@example.com',
        actionType: 'PASSWORD_CHANGE',
        ipAddress: '10.1.1.10',
        now: new Date(baseNow.getTime() + 30 * 1000)
      })
    ).rejects.toMatchObject({ code: 'RATE_LIMIT_EXCEEDED' });
  });
});
