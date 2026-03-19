import test from 'node:test';
import assert from 'node:assert/strict';
import { requestPasswordResetMobile, confirmPasswordResetMobile } from '../src/services/passwordResetApi.js';

test('requestPasswordResetMobile usa endpoint estandar request', async () => {
  const originalFetch = globalThis.fetch;
  let capturedUrl = '';

  globalThis.fetch = async (url) => {
    capturedUrl = String(url);
    return {
      ok: true,
      json: async () => ({ status: 'accepted', message: 'ok' })
    };
  };

  try {
    const result = await requestPasswordResetMobile('user@example.com', {
      apiBaseUrl: 'http://api.local:3000',
      timeoutMs: 1000
    });

    assert.equal(capturedUrl, 'http://api.local:3000/auth/password-reset/request');
    assert.equal(result.status, 'accepted');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('confirmPasswordResetMobile usa endpoint estandar confirm', async () => {
  const originalFetch = globalThis.fetch;
  let capturedUrl = '';

  globalThis.fetch = async (url) => {
    capturedUrl = String(url);
    return {
      ok: true,
      json: async () => ({ status: 'success', message: 'updated' })
    };
  };

  try {
    const result = await confirmPasswordResetMobile(
      'token-12345678901234567890',
      'Password#12345',
      'Password#12345',
      {
        apiBaseUrl: 'http://api.local:3000',
        timeoutMs: 1000
      }
    );

    assert.equal(capturedUrl, 'http://api.local:3000/auth/password-reset/confirm');
    assert.equal(result.status, 'success');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
