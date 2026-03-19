import request from 'supertest';
import { app } from '../../src/app.js';

describe('POST /api/auth/register invalid password', () => {
  test('rechaza password que no cumple política', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'invalid-password@example.com',
        password: 'password1234',
        confirmPassword: 'password1234'
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.code).toBe('VALIDATION_ERROR');
  });
});
