const windowsStore = new Map();
const ONE_HOUR_MS = 60 * 60 * 1000;

const buildKey = (scopeType, scopeKey) => `${scopeType}:${scopeKey}`;

const getActiveWindow = async ({ scopeType, scopeKey, now = new Date() }) => {
  const key = buildKey(scopeType, scopeKey);
  const entry = windowsStore.get(key);
  if (!entry) {
    return null;
  }

  if (new Date(entry.windowEnd) <= now) {
    windowsStore.delete(key);
    return null;
  }

  return { ...entry };
};

const upsertWindowCount = async ({ scopeType, scopeKey, now = new Date() }) => {
  const existing = await getActiveWindow({ scopeType, scopeKey, now });
  const key = buildKey(scopeType, scopeKey);

  if (existing) {
    const updated = {
      ...existing,
      requestCount: existing.requestCount + 1,
      updatedAt: now.toISOString()
    };
    windowsStore.set(key, updated);
    return { ...updated };
  }

  const windowStart = now.toISOString();
  const windowEnd = new Date(now.getTime() + ONE_HOUR_MS).toISOString();
  const created = {
    scopeType,
    scopeKey,
    windowStart,
    windowEnd,
    requestCount: 1,
    updatedAt: now.toISOString()
  };
  windowsStore.set(key, created);
  return { ...created };
};

const resetVerificationRateLimitWindows = () => {
  windowsStore.clear();
};

export { getActiveWindow, upsertWindowCount, resetVerificationRateLimitWindows };