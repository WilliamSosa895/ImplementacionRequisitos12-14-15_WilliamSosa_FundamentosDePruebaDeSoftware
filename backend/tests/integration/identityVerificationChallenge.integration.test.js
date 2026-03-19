import request from 'supertest';
import { app } from '../../src/app.js';
import { resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { resetVerificationRateLimitWindows } from '../../src/repositories/verificationRateLimitRepository.js';

describe('POST /auth/identity-verification/challenges', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
    resetVerificationRateLimitWindows();
  });

  test('devuelve contrato esperado para solicitud valida', async () => {
    const response = await request(app)
      .post('/auth/identity-verification/challenges')
      .send({
        accountIdentifier: 'user@example.com',
        actionType: 'PASSWORD_CHANGE'
      });

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      status: 'pending_verification',
      challengeId: expect.any(String),
      expiresInSeconds: 900
    });
  });
});