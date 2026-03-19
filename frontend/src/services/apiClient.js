const trimTrailingSlash = (value) => String(value).replace(/\/+$/, '');

const resolveApiBaseUrl = () => {
  const fromViteEnv =
    typeof import.meta !== 'undefined' && import.meta?.env?.VITE_API_BASE_URL
      ? import.meta.env.VITE_API_BASE_URL
      : '';

  const fromGlobalConfig =
    typeof globalThis !== 'undefined' && globalThis.__APP_CONFIG__?.VITE_API_BASE_URL
      ? globalThis.__APP_CONFIG__.VITE_API_BASE_URL
      : '';

  return trimTrailingSlash(fromViteEnv || fromGlobalConfig || 'http://localhost:3000');
};

const buildApiUrl = (path) => {
  const normalizedPath = String(path).startsWith('/') ? path : `/${path}`;
  return `${resolveApiBaseUrl()}${normalizedPath}`;
};

const apiPost = async (path, payload) => {
  const response = await fetch(buildApiUrl(path), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data?.error || data?.message || 'No fue posible completar la solicitud.');
    error.code = data?.code || 'API_ERROR';
    if (data && typeof data === 'object') {
      Object.assign(error, data);
    }
    throw error;
  }

  return data;
};

export { apiPost, resolveApiBaseUrl, buildApiUrl };
