import test from 'node:test';
import assert from 'node:assert/strict';
import { runCli } from '../src/cliRunner.js';

test('CLI retorna usage error para dominio no soportado', async () => {
  const lines = [];
  const exitCode = await runCli(['auth', 'request'], {
    stdout: (line) => lines.push({ stream: 'out', line }),
    stderr: (line) => lines.push({ stream: 'err', line })
  });

  assert.equal(exitCode, 4);
  assert.equal(lines[0].stream, 'err');
  const payload = JSON.parse(lines[0].line);
  assert.equal(payload.code, 'USAGE_ERROR');
});

test('CLI retorna usage error para accion no soportada', async () => {
  const lines = [];
  const exitCode = await runCli(['reset', 'unknown'], {
    stdout: (line) => lines.push({ stream: 'out', line }),
    stderr: (line) => lines.push({ stream: 'err', line })
  });

  assert.equal(exitCode, 4);
  const payload = JSON.parse(lines[0].line);
  assert.equal(payload.code, 'USAGE_ERROR');
});
