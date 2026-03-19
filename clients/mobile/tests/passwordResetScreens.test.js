import test from 'node:test';
import assert from 'node:assert/strict';
import { submitPasswordResetRequest } from '../src/screens/passwordResetRequestScreenModel.js';
import { submitPasswordResetConfirm } from '../src/screens/passwordResetConfirmScreenModel.js';

test('request screen model retorna error de validacion por correo invalido', async () => {
  const result = await submitPasswordResetRequest('correo-invalido');
  assert.equal(result.ok, false);
  assert.equal(result.status, 'validation-error');
});

test('request screen model maneja RATE_LIMITED de forma uniforme', async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () => ({
    ok: false,
    status: 429,
    json: async () => ({
      status: 'error',
      code: 'RATE_LIMITED',
      message: 'No fue posible completar la solicitud.'
    })
  });

  try {
    const result = await submitPasswordResetRequest('user@example.com');
    assert.equal(result.ok, false);
    assert.equal(result.status, 'rate-limited');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('confirm screen model valida politica y retorna formato de error JSON', async () => {
  const invalidPolicy = await submitPasswordResetConfirm({
    token: 'token-12345678901234567890',
    newPassword: 'abc',
    confirmPassword: 'abc'
  });

  assert.equal(invalidPolicy.ok, false);
  assert.equal(invalidPolicy.status, 'validation-error');

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => ({
    ok: false,
    status: 400,
    json: async () => ({
      status: 'error',
      code: 'INVALID_TOKEN',
      message: 'No fue posible completar la solicitud.'
    })
  });

  try {
    const apiError = await submitPasswordResetConfirm({
      token: 'token-12345678901234567890',
      newPassword: 'Password#12345',
      confirmPassword: 'Password#12345'
    });

    assert.equal(apiError.ok, false);
    assert.equal(apiError.status, 'error');
    assert.equal(apiError.code, 'INVALID_TOKEN');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
