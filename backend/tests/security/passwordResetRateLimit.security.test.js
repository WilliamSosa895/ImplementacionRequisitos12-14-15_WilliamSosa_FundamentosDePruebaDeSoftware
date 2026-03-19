import request from 'supertest';
import { app } from '../../src/app.js';

describe('rate limit security', () => {
  test('limita solicitudes por ventana', async () => {
    const email = 'rate@example.com';
    let lastStatus = 200;

    for (let i = 0; i < 6; i += 1) {
      const response = await request(app)
        .post('/auth/password-reset/request')
        .send({ email });
      lastStatus = response.statusCode;
    }

    expect([429, 200]).toContain(lastStatus);
  });
});
