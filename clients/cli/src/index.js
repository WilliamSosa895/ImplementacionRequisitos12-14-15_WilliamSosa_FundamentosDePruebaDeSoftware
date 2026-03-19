#!/usr/bin/env node
import { runCli } from './cliRunner.js';
import { EXIT_CODES } from './exitCodes.js';

const main = async () => {
  try {
    const exitCode = await runCli(process.argv.slice(2));
    process.exitCode = exitCode;
  } catch {
    const payload = {
      status: 'error',
      code: 'UNEXPECTED_ERROR',
      message: 'No fue posible completar la solicitud.'
    };
    process.stderr.write(`${JSON.stringify(payload)}\n`);
    process.exitCode = EXIT_CODES.UNEXPECTED_ERROR;
  }
};

main();
