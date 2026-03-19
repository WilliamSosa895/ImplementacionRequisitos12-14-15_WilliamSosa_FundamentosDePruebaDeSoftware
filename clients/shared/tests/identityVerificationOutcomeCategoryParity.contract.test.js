import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('matriz de categorias de resultado mantiene equivalencia web-mobile-cli', () => {
  const matrix = JSON.parse(
    fs.readFileSync(
      path.resolve(__dirname, '../fixtures/identity-verification-outcome-category-matrix.json'),
      'utf8'
    )
  );

  for (const row of matrix.rows) {
    assert.equal(row.web, row.mobile);
    assert.equal(row.mobile, row.cli);
  }
});
