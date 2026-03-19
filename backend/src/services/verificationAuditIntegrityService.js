import { buildIdentityVerificationError } from './identityVerificationErrors.js';

const REQUIRED_FIELDS = ['eventType', 'actionType', 'outcome', 'ipAddress', 'userAgent'];

const assertVerificationAuditIntegrity = (event) => {
  const missing = REQUIRED_FIELDS.filter((field) => !event[field]);
  if (missing.length > 0) {
    throw buildIdentityVerificationError('AUDIT_INTEGRITY_ERROR', {
      message: `Evento de auditoria incompleto: ${missing.join(', ')}`
    });
  }
};

export { REQUIRED_FIELDS, assertVerificationAuditIntegrity };