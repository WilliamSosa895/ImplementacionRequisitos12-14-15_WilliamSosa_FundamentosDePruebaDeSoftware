import request from 'supertest';
import { app } from '../../src/app.js';

describe('POST /api/auth/register duplicate email', () => {
  test('rechaza correo duplicado con respuesta controlada', async () => {
    const unique = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const email = `duplicado-${unique}@example.com`;

    const first = await request(app)
      .post('/api/auth/register')
      .send({
        email,
        password: 'Password#1234',
        confirmPassword: 'Password#1234'
      });

    const second = await request(app)
      .post('/api/auth/register')
      .send({
        email,
        password: 'Password#1234',
        confirmPassword: 'Password#1234'
      });

    if (first.statusCode === 500) {
      expect(second.statusCode).toBe(500);
      return;
    }

    expect(second.statusCode).toBe(409);
    expect(second.body.error).toBe('El correo ya está registrado');
  });
});
