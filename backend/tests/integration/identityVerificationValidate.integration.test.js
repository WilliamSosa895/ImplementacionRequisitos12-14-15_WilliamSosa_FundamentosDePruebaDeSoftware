import request from 'supertest';
import { app } from '../../src/app.js';
import { createChallenge, resetIdentityVerificationRepository } from '../../src/repositories/identityVerificationRepository.js';
import { hashVerificationCode } from '../../src/services/verificationCodeService.js';

describe('POST /auth/identity-verification/validate', () => {
  beforeEach(() => {
    resetIdentityVerificationRepository();
  });

  test('autoriza accion sensible con codigo valido', async () => {
    const challenge = await createChallenge({
      accountIdentifier: 'user@example.com',
      actionType: 'PASSWORD_CHANGE',
      codeHash: hashVerificationCode('123456'),
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString()
    });

    const response = await request(app)
      .post('/auth/identity-verification/validate')
      .send({ challengeId: challenge.id, code: '123456' });

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      status: 'identity_verified',
      actionType: 'PASSWORD_CHANGE'
    });
  });
});