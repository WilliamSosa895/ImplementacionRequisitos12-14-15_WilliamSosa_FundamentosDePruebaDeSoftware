import { hashToken } from '../../src/services/tokenCryptoService.js';

describe('hashToken', () => {
  test('retorna hash SHA-256 hex de 64 caracteres', () => {
    const hash = hashToken('sample-token');
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });
});
