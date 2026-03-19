const insertAuditEvent = async (client, event) => {
  const query = `
    INSERT INTO audit_log (id, event_type, user_id, account_reference, ip_address, user_agent, outcome, reason_code, created_at)
    VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, NOW())
  `;

  await client.query(query, [
    event.eventType,
    event.userId || null,
    event.accountReference || null,
    event.ipAddress || null,
    event.userAgent || null,
    event.outcome,
    event.reasonCode || null
  ]);
};

export { insertAuditEvent };
