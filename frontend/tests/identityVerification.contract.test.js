import { jest } from '@jest/globals';
import {
  requestIdentityVerificationChallenge,
  validateIdentityVerificationCode
} from '../src/services/identityVerificationApi.js';

describe('identity verification frontend contract', () => {
  test('solicita desafio con payload y contrato esperado', async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = jest.fn(async () => ({
      ok: true,
      json: async () => ({
        status: 'pending_verification',
        challengeId: 'challenge-1',
        expiresInSeconds: 900,
        message: 'ok'
      })
    }));

    try {
      const response = await requestIdentityVerificationChallenge({
        accountIdentifier: 'user@example.com',
        actionType: 'PASSWORD_CHANGE'
      });
      expect(response.status).toBe('pending_verification');
      expect(response.expiresInSeconds).toBe(900);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  test('valida codigo con contrato de exito', async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = jest.fn(async () => ({
      ok: true,
      json: async () => ({
        status: 'identity_verified',
        actionType: 'PASSWORD_CHANGE',
        message: 'ok'
      })
    }));

    try {
      const response = await validateIdentityVerificationCode({
        challengeId: 'challenge-1',
        code: '123456'
      });
      expect(response.status).toBe('identity_verified');
      expect(response.actionType).toBe('PASSWORD_CHANGE');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
