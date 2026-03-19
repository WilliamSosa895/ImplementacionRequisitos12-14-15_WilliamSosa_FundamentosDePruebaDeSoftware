import { createChallenge, resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { hashVerificationCode } from '../../src/services/verificationCodeService.js';
import { validateIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';

describe('identity verification lock window', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('mantiene bloqueo durante 15 minutos exactos y permite luego', async () => {
    const startedAt = new Date('2026-01-01T10:00:00.000Z');
    const challenge = await createChallenge({
      accountIdentifier: 'user@example.com',
      actionType: 'PASSWORD_CHANGE',
      codeHash: hashVerificationCode('123456'),
      expiresAt: new Date(startedAt.getTime() + 30 * 60 * 1000).toISOString()
    });

    for (let index = 0; index < 5; index += 1) {
      const now = new Date(startedAt.getTime() + index * 1000);
      await expect(
        validateIdentityVerificationChallenge({ challengeId: challenge.id, code: '000000', now })
      ).rejects.toMatchObject(index < 4 ? { code: 'INVALID_CODE' } : { code: 'ATTEMPTS_EXCEEDED' });
    }

    await expect(
      validateIdentityVerificationChallenge({
        challengeId: challenge.id,
        code: '123456',
        now: new Date(startedAt.getTime() + 14 * 60 * 1000 + 59 * 1000)
      })
    ).rejects.toMatchObject({ code: 'ATTEMPTS_EXCEEDED' });

    await expect(
      validateIdentityVerificationChallenge({
        challengeId: challenge.id,
        code: '123456',
        now: new Date(startedAt.getTime() + 15 * 60 * 1000 + 6000)
      })
    ).resolves.toMatchObject({ status: 'identity_verified' });
  });
});
