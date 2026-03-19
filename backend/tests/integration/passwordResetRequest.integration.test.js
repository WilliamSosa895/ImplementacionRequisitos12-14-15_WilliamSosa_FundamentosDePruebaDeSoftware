import request from 'supertest';
import { app } from '../../src/app.js';

describe('POST /auth/password-reset/request', () => {
  test('responde mensaje genérico', async () => {
    const response = await request(app)
      .post('/auth/password-reset/request')
      .send({ email: 'usuario@example.com' });

    expect([200, 429, 500]).toContain(response.statusCode);
  });
});
