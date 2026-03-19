import { jest } from '@jest/globals';
import { apiPost, buildApiUrl, resolveApiBaseUrl } from '../src/services/apiClient.js';

describe('apiClient web contract', () => {
  test('buildApiUrl usa fallback localhost cuando no hay env', () => {
    expect(buildApiUrl('/auth/password-reset/request')).toBe('http://localhost:3000/auth/password-reset/request');
  });

  test('resolveApiBaseUrl admite configuracion externa global', () => {
    globalThis.__APP_CONFIG__ = {
      VITE_API_BASE_URL: 'http://api.example.internal:3000/'
    };

    expect(resolveApiBaseUrl()).toBe('http://api.example.internal:3000');
    delete globalThis.__APP_CONFIG__;
  });

  test('apiPost preserva contrato de error JSON con RATE_LIMITED', async () => {
    const originalFetch = globalThis.fetch;

    globalThis.fetch = jest.fn(async () => ({
      ok: false,
      status: 429,
      json: async () => ({
        status: 'error',
        code: 'RATE_LIMITED',
        message: 'No fue posible completar la solicitud.'
      })
    }));

    try {
      await expect(apiPost('/auth/password-reset/request', { email: 'user@example.com' })).rejects.toMatchObject({
        code: 'RATE_LIMITED',
        message: 'No fue posible completar la solicitud.'
      });
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
