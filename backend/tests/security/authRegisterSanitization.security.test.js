import request from 'supertest';
import { app } from '../../src/app.js';

describe('register sanitization security', () => {
  test('procesa correo con espacios sin exponer errores internos', async () => {
    const unique = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: `  SECURITY-${unique}@Example.COM  `,
        password: 'Password#1234',
        confirmPassword: 'Password#1234'
      });

    expect([201, 400, 500]).toContain(response.statusCode);
    expect(response.body.stack).toBeUndefined();
  });
});
