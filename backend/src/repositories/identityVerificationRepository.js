import crypto from 'crypto';

const challengesStore = new Map();
const actionRequestsStore = new Map();

const createChallenge = async (payload) => {
  const challenge = {
    id: payload.id || crypto.randomUUID(),
    userId: payload.userId || null,
    accountIdentifier: payload.accountIdentifier,
    actionType: payload.actionType,
    channel: payload.channel || 'EMAIL',
    codeHash: payload.codeHash,
    expiresAt: payload.expiresAt,
    maxAttempts: payload.maxAttempts || 5,
    failedAttempts: 0,
    usedAt: null,
    blockedAt: null,
    createdAt: payload.createdAt || new Date().toISOString(),
    requestIp: payload.requestIp || null,
    requestUserAgent: payload.requestUserAgent || null
  };
  challengesStore.set(challenge.id, challenge);
  return { ...challenge };
};

const findChallengeById = async (id) => {
  const challenge = challengesStore.get(id);
  return challenge ? { ...challenge } : null;
};

const updateChallengeById = async (id, patch) => {
  const current = challengesStore.get(id);
  if (!current) {
    return null;
  }

  const updated = {
    ...current,
    ...patch
  };
  challengesStore.set(id, updated);
  return { ...updated };
};

const createSensitiveActionRequest = async (payload) => {
  const actionRequest = {
    id: payload.id || crypto.randomUUID(),
    challengeId: payload.challengeId || null,
    userId: payload.userId || null,
    actionType: payload.actionType,
    status: payload.status || 'pending',
    reasonCode: payload.reasonCode || null,
    createdAt: payload.createdAt || new Date().toISOString(),
    resolvedAt: payload.resolvedAt || null
  };
  actionRequestsStore.set(actionRequest.id, actionRequest);
  return { ...actionRequest };
};

const updateSensitiveActionRequestById = async (id, patch) => {
  const current = actionRequestsStore.get(id);
  if (!current) {
    return null;
  }

  const updated = {
    ...current,
    ...patch
  };
  actionRequestsStore.set(id, updated);
  return { ...updated };
};

const updateSensitiveActionRequestByChallengeId = async (challengeId, patch) => {
  for (const [id, actionRequest] of actionRequestsStore.entries()) {
    if (actionRequest.challengeId !== challengeId) {
      continue;
    }

    const updated = {
      ...actionRequest,
      ...patch
    };
    actionRequestsStore.set(id, updated);
    return { ...updated };
  }

  return null;
};

const resetIdentityVerificationRepository = () => {
  challengesStore.clear();
  actionRequestsStore.clear();
};

export {
  createChallenge,
  findChallengeById,
  updateChallengeById,
  createSensitiveActionRequest,
  updateSensitiveActionRequestById,
  updateSensitiveActionRequestByChallengeId,
  resetIdentityVerificationRepository
};