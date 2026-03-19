import { createChallenge, resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { hashVerificationCode } from '../../src/services/verificationCodeService.js';
import { validateIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';

const percentile = (values, p) => {
  const ordered = [...values].sort((a, b) => a - b);
  const index = Math.ceil((p / 100) * ordered.length) - 1;
  return ordered[Math.max(0, index)];
};

describe('performance validate endpoint equivalent', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('p95 menor a 700ms', async () => {
    const durations = [];
    for (let i = 0; i < 5; i += 1) {
      const challenge = await createChallenge({
        accountIdentifier: `user${i}@example.com`,
        actionType: 'PASSWORD_CHANGE',
        codeHash: hashVerificationCode('123456'),
        expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString()
      });
      const start = Date.now();
      await validateIdentityVerificationChallenge({ challengeId: challenge.id, code: '123456' });
      durations.push(Date.now() - start);
    }

    expect(percentile(durations, 95)).toBeLessThan(700);
  });
});