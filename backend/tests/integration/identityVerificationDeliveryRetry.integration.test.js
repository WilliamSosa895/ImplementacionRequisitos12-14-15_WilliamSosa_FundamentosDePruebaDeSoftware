import { runWithControlledRetry } from '../../src/services/identityVerificationRetryService.js';

describe('identity verification delivery retry', () => {
  test('recupera envio tras un fallo temporal', async () => {
    let attempts = 0;

    const result = await runWithControlledRetry(
      async () => {
        attempts += 1;
        if (attempts === 1) {
          const error = new Error('temporary delivery failure');
          error.code = 'DELIVERY_TEMPORARY_FAILURE';
          throw error;
        }

        return { status: 'pending_verification' };
      },
      {
        retries: 1,
        shouldRetry: (error) => error?.code === 'DELIVERY_TEMPORARY_FAILURE'
      }
    );

    expect(attempts).toBe(2);
    expect(result.status).toBe('pending_verification');
  });
});
