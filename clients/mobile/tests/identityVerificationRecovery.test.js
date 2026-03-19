import test from 'node:test';
import assert from 'node:assert/strict';
import { buildIdentityVerificationMessage } from '../src/screens/identityVerificationScreenModel.js';

test('mobile recovery diferencia lock y rate-limit', () => {
  const locked = buildIdentityVerificationMessage({
    code: 'ATTEMPTS_EXCEEDED',
    message: 'locked'
  });

  const limited = buildIdentityVerificationMessage({
    code: 'RATE_LIMIT_EXCEEDED',
    message: 'limited'
  });

  assert.equal(locked.category, 'locked');
  assert.equal(limited.category, 'rate-limited');
});
