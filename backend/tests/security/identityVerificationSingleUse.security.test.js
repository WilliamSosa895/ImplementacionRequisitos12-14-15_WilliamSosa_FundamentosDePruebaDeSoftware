import { createChallenge, resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { hashVerificationCode } from '../../src/services/verificationCodeService.js';
import { validateIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';

describe('identity verification single use', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('rechaza reutilizacion del codigo', async () => {
    const challenge = await createChallenge({
      accountIdentifier: 'user@example.com',
      actionType: 'PASSWORD_CHANGE',
      codeHash: hashVerificationCode('123456'),
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString()
    });

    await validateIdentityVerificationChallenge({ challengeId: challenge.id, code: '123456' });

    await expect(
      validateIdentityVerificationChallenge({ challengeId: challenge.id, code: '123456' })
    ).rejects.toMatchObject({ code: 'CODE_ALREADY_USED' });
  });
});