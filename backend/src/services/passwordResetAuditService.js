import { withTransaction } from '../repositories/db.js';
import { insertAuditEvent } from '../repositories/auditLogRepository.js';

const logAuditEvent = async (event) =>
  withTransaction(async (client) => {
    await insertAuditEvent(client, event);
  });

export { logAuditEvent };
