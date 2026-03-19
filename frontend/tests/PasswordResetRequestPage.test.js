import { validateEmail } from '../src/validators/passwordResetRequestValidator.js';

describe('PasswordResetRequest validator', () => {
  test('acepta correo válido', () => {
    expect(validateEmail('user@example.com')).toBeNull();
  });

  test('rechaza correo inválido', () => {
    expect(validateEmail('abc')).toBeTruthy();
  });
});
