import { createChallenge, resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { hashVerificationCode } from '../../src/services/verificationCodeService.js';
import { validateIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';

describe('identity verification TTL', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('rechaza codigo al vencer la ventana exacta de 15 minutos', async () => {
    const now = new Date();
    const challenge = await createChallenge({
      accountIdentifier: 'user@example.com',
      actionType: 'PASSWORD_CHANGE',
      codeHash: hashVerificationCode('123456'),
      expiresAt: new Date(now.getTime() + 15 * 60 * 1000).toISOString()
    });

    await expect(
      validateIdentityVerificationChallenge({
        challengeId: challenge.id,
        code: '123456',
        now: new Date(now.getTime() + 15 * 60 * 1000)
      })
    ).rejects.toMatchObject({ code: 'CODE_EXPIRED' });
  });
});