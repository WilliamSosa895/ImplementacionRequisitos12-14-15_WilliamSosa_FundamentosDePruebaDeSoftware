import request from 'supertest';
import { app } from '../../src/app.js';

const assertErrorShape = (body) => {
  expect(body).toHaveProperty('status', 'error');
  expect(typeof body.code).toBe('string');
  expect(typeof body.message).toBe('string');
};

describe('Password reset contract responses', () => {
  test('request endpoint returns JSON error contract for invalid email', async () => {
    const response = await request(app)
      .post('/auth/password-reset/request')
      .send({ email: 'correo-invalido' });

    expect(response.statusCode).toBe(400);
    assertErrorShape(response.body);
    expect(response.body.code).toBe('VALIDATION_ERROR');
  });

  test('confirm endpoint returns JSON error contract for invalid token', async () => {
    const response = await request(app)
      .post('/auth/password-reset/confirm')
      .send({
        token: 'token-inexistente-pero-con-largo-valido-12345',
        newPassword: 'Password#12345',
        confirmPassword: 'Password#12345'
      });

    expect([400, 500]).toContain(response.statusCode);
    assertErrorShape(response.body);
    if (response.statusCode === 400) {
      expect(response.body.code).toBe('INVALID_TOKEN');
    }
  });

  test('request endpoint returns JSON error contract when rate limited', async () => {
    const email = 'rate-limit-contract@example.com';
    const attempts = [];

    for (let index = 0; index < 6; index += 1) {
      const response = await request(app)
        .post('/auth/password-reset/request')
        .send({ email });
      attempts.push(response);
    }

    const rateLimited = attempts.find((item) => item.statusCode === 429);
    expect(rateLimited).toBeDefined();
    assertErrorShape(rateLimited.body);
    expect(rateLimited.body.code).toBe('RATE_LIMITED');
  });
});
