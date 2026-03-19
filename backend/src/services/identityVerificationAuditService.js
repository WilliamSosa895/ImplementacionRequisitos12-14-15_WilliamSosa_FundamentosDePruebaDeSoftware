import crypto from 'crypto';
import { insertVerificationAuditEvent } from '../repositories/verificationAuditRepository.js';
import { assertVerificationAuditIntegrity } from './verificationAuditIntegrityService.js';

const recordIdentityVerificationAuditEvent = async (event) => {
  const normalized = {
    id: event.id || crypto.randomUUID(),
    eventType: event.eventType,
    actionType: event.actionType,
    outcome: event.outcome,
    reasonCode: event.reasonCode || null,
    challengeId: event.challengeId || null,
    actionRequestId: event.actionRequestId || null,
    userId: event.userId || null,
    ipAddress: event.ipAddress,
    userAgent: event.userAgent,
    createdAt: event.createdAt || new Date().toISOString()
  };

  assertVerificationAuditIntegrity(normalized);
  return insertVerificationAuditEvent(normalized);
};

export { recordIdentityVerificationAuditEvent };