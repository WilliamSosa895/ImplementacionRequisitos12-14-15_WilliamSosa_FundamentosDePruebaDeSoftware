import crypto from 'crypto';

const generateResetToken = () => crypto.randomBytes(32).toString('base64url');

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

export { generateResetToken, hashToken };
