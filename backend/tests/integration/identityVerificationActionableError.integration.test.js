import request from 'supertest';
import { app } from '../../src/app.js';
import { resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';

describe('identity verification actionable errors', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('respuesta de error incluye code, message y nextAction', async () => {
    const response = await request(app)
      .post('/auth/identity-verification/validate')
      .send({
        challengeId: '3f1668d8-74ca-4fdf-b235-ef3d4d8f57a2',
        code: '123456'
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toMatchObject({
      status: 'error',
      code: expect.any(String),
      message: expect.any(String),
      nextAction: expect.any(String)
    });
  });
});
