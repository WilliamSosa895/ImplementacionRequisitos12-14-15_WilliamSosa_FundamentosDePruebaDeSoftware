import { passwordResetConfirmValidator } from '../../src/validators/passwordResetConfirmValidator.js';

describe('password policy', () => {
  test('validator array existe', () => {
    expect(Array.isArray(passwordResetConfirmValidator)).toBe(true);
    expect(passwordResetConfirmValidator.length).toBeGreaterThan(0);
  });
});
