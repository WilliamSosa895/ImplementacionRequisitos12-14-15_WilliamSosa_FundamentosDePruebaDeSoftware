import { mapIdentityVerificationError } from '../src/services/identityVerificationApi.js';

describe('identity verification web error messages', () => {
  test('mapea mensajes distinguibles para codigo invalido y expirado', () => {
    const invalid = mapIdentityVerificationError({ code: 'INVALID_CODE' });
    const expired = mapIdentityVerificationError({ code: 'CODE_EXPIRED' });

    expect(invalid.category).toBe('validation-error');
    expect(expired.nextAction).toBe('Solicita un nuevo codigo de verificacion.');
  });

  test('mapea bloqueo y limitacion con acciones recomendadas', () => {
    const locked = mapIdentityVerificationError({ code: 'ATTEMPTS_EXCEEDED' });
    const rateLimited = mapIdentityVerificationError({ code: 'RATE_LIMIT_EXCEEDED' });

    expect(locked.category).toBe('locked');
    expect(rateLimited.category).toBe('rate-limited');
    expect(locked.nextAction).toContain('15 minutos');
  });
});
