import { runWithControlledRetry } from '../../src/services/identityVerificationRetryService.js';

describe('identity verification validation retry', () => {
  test('recupera validacion tras fallo temporal controlado', async () => {
    let attempts = 0;

    const result = await runWithControlledRetry(
      async () => {
        attempts += 1;
        if (attempts === 1) {
          const error = new Error('temporary validation failure');
          error.code = 'VALIDATION_TEMPORARY_FAILURE';
          throw error;
        }

        return { status: 'identity_verified' };
      },
      {
        retries: 1,
        shouldRetry: (error) => error?.code === 'VALIDATION_TEMPORARY_FAILURE'
      }
    );

    expect(attempts).toBe(2);
    expect(result.status).toBe('identity_verified');
  });
});
