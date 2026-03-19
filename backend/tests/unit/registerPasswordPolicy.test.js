import { validatePasswordPolicyRules } from '../../src/validators/passwordPolicyValidator.js';

describe('register password policy', () => {
  test('rechaza contraseña inválida', () => {
    expect(validatePasswordPolicyRules('abc')).toBeTruthy();
  });

  test('acepta contraseña válida', () => {
    expect(validatePasswordPolicyRules('Password#1234')).toBeNull();
  });
});
