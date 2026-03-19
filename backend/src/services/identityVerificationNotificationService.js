import { buildIdentityVerificationError } from './identityVerificationErrors.js';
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

const sendIdentityVerificationCode = async ({ accountIdentifier, code, actionType }) => {
  if (process.env.RF15_FORCE_DELIVERY_FAILURE === '1') {
    throw buildIdentityVerificationError('DELIVERY_TEMPORARY_FAILURE');
  }

  if (!process.env.SMTP_HOST) {
    return {
      accepted: true,
      channel: 'EMAIL',
      destination: accountIdentifier,
      actionType,
      previewCode: code
    };
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || 'no-reply@example.com',
      to: accountIdentifier,
      subject: 'Codigo de verificacion de identidad',
      text: `Tu codigo temporal para ${actionType} es: ${code}. Vigencia: 15 minutos.`
    });

    return {
      accepted: true,
      channel: 'EMAIL',
      destination: accountIdentifier,
      actionType,
      messageId: info.messageId,
      previewCode: process.env.RF15_DEBUG_EXPOSE_CODE === '1' ? code : undefined
    };
  } catch {
    throw buildIdentityVerificationError('DELIVERY_TEMPORARY_FAILURE');
  }
};

export { sendIdentityVerificationCode };