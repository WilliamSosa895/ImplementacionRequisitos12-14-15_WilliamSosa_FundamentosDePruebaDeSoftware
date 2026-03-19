import test from 'node:test';
import assert from 'node:assert/strict';
import { runCli } from '../src/cliRunner.js';

test('CLI verify request retorna pending_verification', async () => {
  const lines = [];
  const exitCode = await runCli(
    ['verify', 'request', '--account', 'user@example.com', '--action', 'PASSWORD_CHANGE'],
    {
      stdout: (line) => lines.push({ stream: 'out', line }),
      stderr: (line) => lines.push({ stream: 'err', line }),
      config: { apiBaseUrl: 'http://api.local:3000', timeoutMs: 1000 },
      api: {
        requestPasswordResetCli: async () => ({ status: 'accepted' }),
        confirmPasswordResetCli: async () => ({ status: 'success' }),
        requestIdentityVerificationCli: async () => ({
          status: 'pending_verification',
          challengeId: 'cli-challenge',
          expiresInSeconds: 900
        }),
        confirmIdentityVerificationCli: async () => ({ status: 'identity_verified' })
      }
    }
  );

  assert.equal(exitCode, 0);
  const payload = JSON.parse(lines[0].line);
  assert.equal(payload.status, 'pending_verification');
});
