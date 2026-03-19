import { createChallenge, resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { hashVerificationCode } from '../../src/services/verificationCodeService.js';
import { validateIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';

describe('identity verification attempts exceeded', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('bloquea tras 5 intentos fallidos consecutivos', async () => {
    const challenge = await createChallenge({
      accountIdentifier: 'user@example.com',
      actionType: 'PASSWORD_CHANGE',
      codeHash: hashVerificationCode('123456'),
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString()
    });

    for (let index = 0; index < 4; index += 1) {
      await expect(
        validateIdentityVerificationChallenge({ challengeId: challenge.id, code: '000000' })
      ).rejects.toMatchObject({ code: 'INVALID_CODE' });
    }

    await expect(
      validateIdentityVerificationChallenge({ challengeId: challenge.id, code: '000000' })
    ).rejects.toMatchObject({ code: 'ATTEMPTS_EXCEEDED' });
  });
});
