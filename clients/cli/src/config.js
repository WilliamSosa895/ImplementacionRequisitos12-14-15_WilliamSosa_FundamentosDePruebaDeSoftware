import { resolveClientConfig } from '../../shared/src/clientConfig.js';
import fs from 'node:fs';

const loadFileConfig = () => {
  const configPath = process.env.CLI_CONFIG_PATH;
  if (!configPath) {
    return {};
  }

  try {
    const content = fs.readFileSync(configPath, 'utf8');
    const parsed = JSON.parse(content);
    return {
      apiBaseUrl: parsed?.API_BASE_URL || parsed?.apiBaseUrl,
      timeoutMs: parsed?.API_TIMEOUT_MS || parsed?.apiTimeoutMs
    };
  } catch {
    return {};
  }
};

const loadCliConfig = () =>
  resolveClientConfig({
    ...loadFileConfig(),
    apiBaseUrl: process.env.API_BASE_URL || loadFileConfig().apiBaseUrl,
    timeoutMs: process.env.API_TIMEOUT_MS || loadFileConfig().timeoutMs
  });

export { loadCliConfig };
