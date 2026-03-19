const runWithControlledRetry = async (operation, { retries = 1, shouldRetry } = {}) => {
  let attempt = 0;
  let lastError;

  while (attempt <= retries) {
    try {
      return await operation(attempt + 1);
    } catch (error) {
      lastError = error;
      const retry = typeof shouldRetry === 'function' ? shouldRetry(error) : false;
      if (!retry || attempt === retries) {
        break;
      }
    }
    attempt += 1;
  }

  throw lastError;
};

export { runWithControlledRetry };