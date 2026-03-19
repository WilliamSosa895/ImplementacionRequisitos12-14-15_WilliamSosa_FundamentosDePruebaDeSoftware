import { validatePasswordPolicy, validatePasswordConfirmation } from '../src/validators/passwordResetConfirmValidator.js';

describe('PasswordResetConfirm validator', () => {
  test('rechaza contraseña corta', () => {
    expect(validatePasswordPolicy('abc')).toBeTruthy();
  });

  test('acepta contraseña válida y confirmación correcta', () => {
    const password = 'Password#1234';
    expect(validatePasswordPolicy(password)).toBeNull();
    expect(validatePasswordConfirmation(password, password)).toBeNull();
  });
});
