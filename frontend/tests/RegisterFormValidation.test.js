import {
  validateEmail,
  validatePasswordPolicy,
  validatePasswordConfirmation,
  validateRegisterForm
} from '../src/validators/authRegisterFormValidator.js';

describe('RegisterForm validation', () => {
  test('rechaza correo inválido', () => {
    expect(validateEmail('abc')).toBeTruthy();
  });

  test('rechaza contraseña sin complejidad', () => {
    expect(validatePasswordPolicy('password1234')).toBeTruthy();
  });

  test('rechaza confirmación no coincidente', () => {
    expect(validatePasswordConfirmation('Password#1234', 'Password#12345')).toBeTruthy();
  });

  test('acepta payload válido', () => {
    const error = validateRegisterForm({
      email: 'user@example.com',
      password: 'Password#1234',
      confirmPassword: 'Password#1234'
    });

    expect(error).toBeNull();
  });
});
