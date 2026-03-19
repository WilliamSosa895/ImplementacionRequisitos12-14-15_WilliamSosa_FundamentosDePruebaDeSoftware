import { resolveClientConfig } from '../../shared/src/clientConfig.js';

const readEnv = (key) => {
  if (typeof process !== 'undefined' && process?.env && process.env[key]) {
    return process.env[key];
  }

  if (typeof globalThis !== 'undefined' && globalThis.__APP_CONFIG__?.[key]) {
    return globalThis.__APP_CONFIG__[key];
  }

  return undefined;
};

const loadMobileConfig = () =>
  resolveClientConfig({
    apiBaseUrl: readEnv('API_BASE_URL') || readEnv('EXPO_PUBLIC_API_BASE_URL'),
    timeoutMs: readEnv('API_TIMEOUT_MS') || readEnv('EXPO_PUBLIC_API_TIMEOUT_MS')
  });

export { loadMobileConfig };
