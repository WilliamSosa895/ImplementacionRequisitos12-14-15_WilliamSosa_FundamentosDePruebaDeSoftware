import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('fixtures de respuestas incluyen RATE_LIMIT_EXCEEDED para paridad multiplataforma', () => {
  const content = fs.readFileSync(
    path.resolve(__dirname, '../fixtures/identity-verification-response-fixtures.json'),
    'utf8'
  );

  const fixtures = JSON.parse(content);
  assert.equal(fixtures.errors.rateLimited.code, 'RATE_LIMIT_EXCEEDED');
  assert.equal(fixtures.errors.rateLimited.nextAction.length > 0, true);
});
