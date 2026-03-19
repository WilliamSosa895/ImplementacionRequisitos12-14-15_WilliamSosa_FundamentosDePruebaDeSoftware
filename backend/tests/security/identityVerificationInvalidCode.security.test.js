import { createChallenge, resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { hashVerificationCode } from '../../src/services/verificationCodeService.js';
import { validateIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';

describe('identity verification invalid code', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('rechaza codigo incorrecto', async () => {
    const challenge = await createChallenge({
      accountIdentifier: 'user@example.com',
      actionType: 'PASSWORD_CHANGE',
      codeHash: hashVerificationCode('123456'),
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString()
    });

    await expect(
      validateIdentityVerificationChallenge({ challengeId: challenge.id, code: '000000' })
    ).rejects.toMatchObject({ code: 'INVALID_CODE' });
  });
});