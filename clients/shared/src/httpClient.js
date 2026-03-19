import { buildUrl } from './clientConfig.js';

const apiPost = async ({ apiBaseUrl, timeoutMs, path, payload }) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(buildUrl(apiBaseUrl, path), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    const data = await response.json().catch(() => ({
      status: 'error',
      code: 'INVALID_JSON_RESPONSE',
      message: 'Respuesta no valida del servidor.'
    }));

    if (!response.ok) {
      const error = new Error(data?.message || 'No fue posible completar la solicitud.');
      error.code = data?.code || 'API_ERROR';
      error.status = response.status;
      throw error;
    }

    return data;
  } finally {
    clearTimeout(timer);
  }
};

export { apiPost };
