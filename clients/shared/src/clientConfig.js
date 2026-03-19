const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const DEFAULT_TIMEOUT_MS = 10000;

const trimTrailingSlash = (value) => value.replace(/\/+$/, '');

const parseTimeout = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return DEFAULT_TIMEOUT_MS;
  }
  return parsed;
};

const resolveClientConfig = ({
  apiBaseUrl,
  timeoutMs,
  defaultApiBaseUrl = DEFAULT_API_BASE_URL
} = {}) => {
  const normalizedApiBaseUrl = trimTrailingSlash(
    String(apiBaseUrl || defaultApiBaseUrl || DEFAULT_API_BASE_URL)
  );

  return {
    apiBaseUrl: normalizedApiBaseUrl,
    timeoutMs: parseTimeout(timeoutMs)
  };
};

const buildUrl = (apiBaseUrl, path) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${trimTrailingSlash(apiBaseUrl)}${normalizedPath}`;
};

export { DEFAULT_API_BASE_URL, DEFAULT_TIMEOUT_MS, resolveClientConfig, buildUrl };
