import test from 'node:test';
import assert from 'node:assert/strict';
import { runCli } from '../src/cliRunner.js';

test('CLI reset request retorna exito con salida JSON', async () => {
  const lines = [];

  const exitCode = await runCli(
    ['reset', 'request', '--email', 'user@example.com'],
    {
      stdout: (line) => lines.push({ stream: 'out', line }),
      stderr: (line) => lines.push({ stream: 'err', line }),
      config: { apiBaseUrl: 'http://api.local:3000', timeoutMs: 1000 },
      api: {
        requestPasswordResetCli: async () => ({
          status: 'accepted',
          message: 'Si el correo corresponde a una cuenta activa, recibiras instrucciones.'
        }),
        confirmPasswordResetCli: async () => ({ status: 'success', message: 'ok' })
      }
    }
  );

  assert.equal(exitCode, 0);
  assert.equal(lines.length, 1);
  assert.equal(lines[0].stream, 'out');
  const payload = JSON.parse(lines[0].line);
  assert.equal(payload.status, 'accepted');
});

test('CLI reset request retorna error por validacion de email', async () => {
  const lines = [];

  const exitCode = await runCli(
    ['reset', 'request', '--email', 'correo-invalido'],
    {
      stdout: (line) => lines.push({ stream: 'out', line }),
      stderr: (line) => lines.push({ stream: 'err', line }),
      config: { apiBaseUrl: 'http://api.local:3000', timeoutMs: 1000 },
      api: {
        requestPasswordResetCli: async () => ({ status: 'accepted', message: 'ok' }),
        confirmPasswordResetCli: async () => ({ status: 'success', message: 'ok' })
      }
    }
  );

  assert.equal(exitCode, 2);
  assert.equal(lines[0].stream, 'err');
  const payload = JSON.parse(lines[0].line);
  assert.equal(payload.code, 'VALIDATION_ERROR');
});
