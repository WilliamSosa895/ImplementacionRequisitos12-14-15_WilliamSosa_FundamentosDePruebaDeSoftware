import request from 'supertest';
import { app } from '../../src/app.js';

describe('register safe errors security', () => {
  test('devuelve error controlado para payload inválido', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'x',
        password: 'x',
        confirmPassword: 'y'
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('status', 'error');
    expect(response.body).toHaveProperty('code', 'VALIDATION_ERROR');
    expect(response.body).not.toHaveProperty('stack');
  });
});
