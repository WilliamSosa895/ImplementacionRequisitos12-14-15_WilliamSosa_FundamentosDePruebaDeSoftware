import { authRegisterValidator, sanitizeRegisterPayload } from '../../src/validators/authRegisterValidator.js';

describe('auth register validator', () => {
  test('exporta array de validación', () => {
    expect(Array.isArray(authRegisterValidator)).toBe(true);
    expect(authRegisterValidator.length).toBeGreaterThan(0);
  });

  test('sanitiza y normaliza correo', () => {
    const payload = sanitizeRegisterPayload({
      email: '  USER@Example.COM  ',
      password: 'Password#1234',
      confirmPassword: 'Password#1234'
    });

    expect(payload.email).toBe('user@example.com');
  });
});
