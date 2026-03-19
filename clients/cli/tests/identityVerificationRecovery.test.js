import test from 'node:test';
import assert from 'node:assert/strict';
import { runCli } from '../src/cliRunner.js';

test('CLI verify confirm refleja codigo de bloqueo y mensaje accionable', async () => {
  const lines = [];
  const exitCode = await runCli(
    ['verify', 'confirm', '--challenge', 'cid-1', '--code', '123456'],
    {
      stdout: (line) => lines.push({ stream: 'out', line }),
      stderr: (line) => lines.push({ stream: 'err', line }),
      config: { apiBaseUrl: 'http://api.local:3000', timeoutMs: 1000 },
      api: {
        requestPasswordResetCli: async () => ({ status: 'accepted' }),
        confirmPasswordResetCli: async () => ({ status: 'success' }),
        requestIdentityVerificationCli: async () => ({ status: 'pending_verification' }),
        confirmIdentityVerificationCli: async () => {
          const error = new Error('Excediste el numero de intentos permitidos.');
          error.code = 'ATTEMPTS_EXCEEDED';
          throw error;
        }
      }
    }
  );

  assert.equal(exitCode, 3);
  const payload = JSON.parse(lines[0].line);
  assert.equal(payload.code, 'ATTEMPTS_EXCEEDED');
});
