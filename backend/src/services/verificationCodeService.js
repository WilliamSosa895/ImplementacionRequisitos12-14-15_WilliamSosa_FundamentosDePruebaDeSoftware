import crypto from 'crypto';

const generateVerificationCode = () => {
  const value = crypto.randomInt(0, 1000000);
  return value.toString().padStart(6, '0');
};

const hashVerificationCode = (code) =>
  crypto.createHash('sha256').update(String(code)).digest('hex');

const isVerificationCodeMatch = (code, hash) => hashVerificationCode(code) === hash;

export { generateVerificationCode, hashVerificationCode, isVerificationCodeMatch };