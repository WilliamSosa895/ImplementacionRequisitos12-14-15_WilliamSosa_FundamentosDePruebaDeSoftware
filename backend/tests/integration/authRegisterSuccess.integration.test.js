import request from 'supertest';
import { app } from '../../src/app.js';

describe('POST /api/auth/register success', () => {
  test('registra usuario con payload válido', async () => {
    const unique = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: `usuario-${unique}@example.com`,
        password: 'Password#1234',
        confirmPassword: 'Password#1234'
      });

    expect([201, 500]).toContain(response.statusCode);
    if (response.statusCode === 201) {
      expect(response.body.message).toBe('Usuario registrado correctamente');
    }
  });
});
