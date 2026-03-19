import { requestIdentityVerificationChallenge } from '../../src/services/identityVerificationService.js';
import { resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { resetVerificationRateLimitWindows } from '../../src/repositories/verificationRateLimitRepository.js';

const percentile = (values, p) => {
  const ordered = [...values].sort((a, b) => a - b);
  const index = Math.ceil((p / 100) * ordered.length) - 1;
  return ordered[Math.max(0, index)];
};

describe('performance challenge endpoint equivalent', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
    resetVerificationRateLimitWindows();
  });

  test('p95 menor a 500ms', async () => {
    const durations = [];
    for (let i = 0; i < 5; i += 1) {
      const start = Date.now();
      await requestIdentityVerificationChallenge({
        accountIdentifier: `user${i}@example.com`,
        actionType: 'PASSWORD_CHANGE',
        ipAddress: `127.0.0.${i}`,
        userAgent: 'jest'
      });
      durations.push(Date.now() - start);
    }

    expect(percentile(durations, 95)).toBeLessThan(500);
  });
});