import request from 'supertest';
import { app } from '../../src/app.js';

describe('POST /auth/password-reset/confirm', () => {
  test('rechaza token inválido', async () => {
    const response = await request(app)
      .post('/auth/password-reset/confirm')
      .send({
        token: 'invalid-token',
        newPassword: 'Password#1234',
        confirmPassword: 'Password#1234'
      });

    expect([400, 500]).toContain(response.statusCode);
  });
});
