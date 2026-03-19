const auditEventsStore = [];

const insertVerificationAuditEvent = async (event) => {
  const persisted = {
    id: event.id,
    ...event,
    createdAt: event.createdAt || new Date().toISOString()
  };
  auditEventsStore.push(persisted);
  return { ...persisted };
};

const listVerificationAuditEvents = async () => auditEventsStore.map((event) => ({ ...event }));

const resetVerificationAuditEvents = () => {
  auditEventsStore.length = 0;
};

export { insertVerificationAuditEvent, listVerificationAuditEvents, resetVerificationAuditEvents };