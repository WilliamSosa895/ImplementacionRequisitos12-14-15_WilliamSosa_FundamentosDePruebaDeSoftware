import { invalidateActiveSessionsByUser } from '../repositories/sessionsRepository.js';

const invalidateSessions = async (client, userId) => {
  await invalidateActiveSessionsByUser(client, userId);
};

export { invalidateSessions };
