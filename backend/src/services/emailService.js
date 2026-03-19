import nodemailer from 'nodemailer';

const smtpPort = Number(process.env.SMTP_PORT || 25);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: process.env.SMTP_SECURE === 'true',
  auth: process.env.SMTP_USER
    ? {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    : undefined
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isTransientSmtpError = (error) => {
  if (!error) {
    return false;
  }

  const code = String(error.code || '').toUpperCase();
  const message = String(error.message || '').toUpperCase();
  return (
    code === 'EDNS' ||
    code === 'EAI_AGAIN' ||
    code === 'ENOTFOUND' ||
    code === 'ETIMEDOUT' ||
    code === 'ESOCKET' ||
    code === 'ECONNECTION' ||
    message.includes('EAI_AGAIN') ||
    message.includes('ENOTFOUND')
  );
};

const sendPasswordResetEmail = async ({ to, token }) => {
  const resetLink = `${process.env.APP_BASE_URL}/reset?token=${encodeURIComponent(token)}`;
  const maxAttempts = Number(process.env.SMTP_RETRY_ATTEMPTS || 3);
  const retryDelayMs = Number(process.env.SMTP_RETRY_DELAY_MS || 1200);
  const debugBcc = String(process.env.SMTP_DEBUG_BCC || '').trim();

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const info = await transporter.sendMail({
        from: process.env.SMTP_FROM || 'no-reply@example.com',
        to,
        bcc: debugBcc || undefined,
        subject: 'Restablecimiento de contraseña',
        text: `Para restablecer tu contraseña, abre este enlace: ${resetLink}`
      });
      return {
        messageId: info.messageId,
        accepted: info.accepted,
        rejected: info.rejected,
        response: info.response,
        attempt
      };
    } catch (error) {
      const canRetry = attempt < maxAttempts && isTransientSmtpError(error);
      if (!canRetry) {
        throw error;
      }
      await sleep(retryDelayMs * attempt);
    }
  }
};

export { sendPasswordResetEmail };
