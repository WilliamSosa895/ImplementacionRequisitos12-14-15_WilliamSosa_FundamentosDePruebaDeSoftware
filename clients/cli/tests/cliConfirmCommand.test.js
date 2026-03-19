import test from 'node:test';
import assert from 'node:assert/strict';
import { runCli } from '../src/cliRunner.js';

test('CLI reset confirm retorna exito con salida JSON', async () => {
  const lines = [];

  const exitCode = await runCli(
    [
      'reset',
      'confirm',
      '--token',
      'token-12345678901234567890',
      '--new-password',
      'Password#12345',
      '--confirm-password',
      'Password#12345'
    ],
    {
      stdout: (line) => lines.push({ stream: 'out', line }),
      stderr: (line) => lines.push({ stream: 'err', line }),
      config: { apiBaseUrl: 'http://api.local:3000', timeoutMs: 1000 },
      api: {
        requestPasswordResetCli: async () => ({ status: 'accepted', message: 'ok' }),
        confirmPasswordResetCli: async () => ({
          status: 'success',
          message: 'Tu contrasena fue actualizada correctamente.'
        })
      }
    }
  );

  assert.equal(exitCode, 0);
  assert.equal(lines[0].stream, 'out');
  const payload = JSON.parse(lines[0].line);
  assert.equal(payload.status, 'success');
});

test('CLI reset confirm retorna error API con codigo JSON estandar', async () => {
  const lines = [];

  const exitCode = await runCli(
    [
      'reset',
      'confirm',
      '--token',
      'token-12345678901234567890',
      '--new-password',
      'Password#12345',
      '--confirm-password',
      'Password#12345'
    ],
    {
      stdout: (line) => lines.push({ stream: 'out', line }),
      stderr: (line) => lines.push({ stream: 'err', line }),
      config: { apiBaseUrl: 'http://api.local:3000', timeoutMs: 1000 },
      api: {
        requestPasswordResetCli: async () => ({ status: 'accepted', message: 'ok' }),
        confirmPasswordResetCli: async () => {
          const error = new Error('No fue posible completar la solicitud.');
          error.code = 'INVALID_TOKEN';
          throw error;
        }
      }
    }
  );

  assert.equal(exitCode, 3);
  assert.equal(lines[0].stream, 'err');
  const payload = JSON.parse(lines[0].line);
  assert.equal(payload.code, 'INVALID_TOKEN');
});
