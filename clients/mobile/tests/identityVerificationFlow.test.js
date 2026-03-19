import test from 'node:test';
import assert from 'node:assert/strict';

import {
  requestIdentityVerificationChallengeMobile,
  validateIdentityVerificationCodeMobile
} from '../src/services/identityVerificationApi.js';

test('mobile flow usa contrato RF-15 challenge y validate', async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;

  globalThis.fetch = async (_url, options) => {
    calls += 1;
    if (calls === 1) {
      const payload = JSON.parse(options.body);
      assert.equal(payload.actionType, 'PASSWORD_CHANGE');
      return {
        ok: true,
        json: async () => ({
          status: 'pending_verification',
          challengeId: 'mobile-challenge',
          expiresInSeconds: 900
        })
      };
    }

    return {
      ok: true,
      json: async () => ({
        status: 'identity_verified',
        actionType: 'PASSWORD_CHANGE'
      })
    };
  };

  try {
    const challenge = await requestIdentityVerificationChallengeMobile({
      accountIdentifier: 'mobile@example.com',
      actionType: 'PASSWORD_CHANGE'
    });

    assert.equal(challenge.status, 'pending_verification');

    const validation = await validateIdentityVerificationCodeMobile({
      challengeId: challenge.challengeId,
      code: '123456'
    });

    assert.equal(validation.status, 'identity_verified');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
