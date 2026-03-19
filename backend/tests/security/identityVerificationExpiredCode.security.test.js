import { createChallenge, resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { hashVerificationCode } from '../../src/services/verificationCodeService.js';
import { validateIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';

describe('identity verification expired code', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('rechaza codigo expirado', async () => {
    const challenge = await createChallenge({
      accountIdentifier: 'user@example.com',
      actionType: 'PASSWORD_CHANGE',
      codeHash: hashVerificationCode('123456'),
      expiresAt: new Date(Date.now() - 1000).toISOString()
    });

    await expect(
      validateIdentityVerificationChallenge({ challengeId: challenge.id, code: '123456' })
    ).rejects.toMatchObject({ code: 'CODE_EXPIRED' });
  });
});
