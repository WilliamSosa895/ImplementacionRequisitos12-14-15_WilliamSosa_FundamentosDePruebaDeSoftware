import { generateResetToken } from '../../src/services/tokenCryptoService.js';

describe('tokenCryptoService', () => {
  test('genera token no vacío y suficientemente largo', () => {
    const token = generateResetToken();
    expect(token).toBeTruthy();
    expect(token.length).toBeGreaterThan(20);
  });
});
