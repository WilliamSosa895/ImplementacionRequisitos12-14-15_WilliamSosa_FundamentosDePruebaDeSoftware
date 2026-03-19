import { withTransaction } from '../repositories/db.js';
import { findActiveUserByEmail } from '../repositories/usersRepository.js';
import { insertResetToken } from '../repositories/passwordResetTokenRepository.js';
import { insertAuditEvent } from '../repositories/auditLogRepository.js';
import { generateResetToken, hashToken } from './tokenCryptoService.js';
import { sendPasswordResetEmail } from './emailService.js';

const buildNeutralResponse = () => ({
  status: 'accepted',
  message: 'Si el correo corresponde a una cuenta activa, recibirás instrucciones.'
});

const requestPasswordReset = async ({ email, ipAddress, userAgent }) => {
  const user = await findActiveUserByEmail(email);

  if (!user) {
    await withTransaction(async (client) => {
      await insertAuditEvent(client, {
        eventType: 'reset_requested',
        accountReference: email,
        ipAddress,
        userAgent,
        outcome: 'failure',
        reasonCode: 'ACCOUNT_NOT_FOUND_OR_INACTIVE'
      });
    });
    return buildNeutralResponse();
  }

  const token = generateResetToken();
  const tokenHash = hashToken(token);
  const ttlMinutes = Number(process.env.TOKEN_TTL_MINUTES || 15);
  const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);

  await withTransaction(async (client) => {
    await insertResetToken(client, {
      userId: user.id,
      tokenHash,
      expiresAt,
      ip: ipAddress,
      userAgent
    });

    await insertAuditEvent(client, {
      eventType: 'reset_requested',
      userId: user.id,
      accountReference: user.email,
      ipAddress,
      userAgent,
      outcome: 'success',
      reasonCode: 'TOKEN_CREATED'
    });
  });

  const emailResult = await sendPasswordResetEmail({ to: user.email, token });

  console.log(
    '[password-reset][email-sent]',
    JSON.stringify({
      to: user.email,
      messageId: emailResult?.messageId,
      accepted: emailResult?.accepted,
      rejected: emailResult?.rejected,
      response: emailResult?.response,
      attempt: emailResult?.attempt
    })
  );

  return buildNeutralResponse();
};

export { requestPasswordReset };
