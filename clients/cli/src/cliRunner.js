import { parseCliArgs } from './argParser.js';
import { EXIT_CODES } from './exitCodes.js';
import { loadCliConfig } from './config.js';
import { requestPasswordResetCli, confirmPasswordResetCli } from './passwordResetApi.js';
import { requestIdentityVerificationCli, confirmIdentityVerificationCli } from './identityVerificationApi.js';
import { runResetRequestCommand } from './commands/resetRequestCommand.js';
import { runResetConfirmCommand } from './commands/resetConfirmCommand.js';
import {
  runVerifyRequestCommand,
  runVerifyConfirmCommand
} from './commands/identityVerificationCommands.js';

const formatUsage = () => ({
  status: 'error',
  code: 'USAGE_ERROR',
  message:
    'Uso: reset request --email <correo> | reset confirm --token <token> --new-password <password> --confirm-password <password> | verify request --account <cuenta> --action <ACTION_TYPE> | verify confirm --challenge <id> --code <123456>'
});

const runCli = async (argv, dependencies = {}) => {
  const stdout = dependencies.stdout || ((line) => process.stdout.write(`${line}\n`));
  const stderr = dependencies.stderr || ((line) => process.stderr.write(`${line}\n`));
  const config = dependencies.config || loadCliConfig();

  const api = dependencies.api || {
    requestPasswordResetCli,
    confirmPasswordResetCli,
    requestIdentityVerificationCli,
    confirmIdentityVerificationCli
  };

  const { domain, action, options } = parseCliArgs(argv);

  let result;
  if (domain !== 'reset' && domain !== 'verify') {
    result = {
      exitCode: EXIT_CODES.USAGE_ERROR,
      payload: formatUsage()
    };
  } else if (domain === 'reset' && action === 'request') {
    result = await runResetRequestCommand({ options, api, config });
  } else if (domain === 'reset' && action === 'confirm') {
    result = await runResetConfirmCommand({ options, api, config });
  } else if (domain === 'verify' && action === 'request') {
    result = await runVerifyRequestCommand({ options, api, config });
  } else if (domain === 'verify' && action === 'confirm') {
    result = await runVerifyConfirmCommand({ options, api, config });
  } else {
    result = {
      exitCode: EXIT_CODES.USAGE_ERROR,
      payload: formatUsage()
    };
  }

  const line = JSON.stringify(result.payload);
  if (result.exitCode === EXIT_CODES.SUCCESS) {
    stdout(line);
  } else {
    stderr(line);
  }

  return result.exitCode;
};

export { runCli };
