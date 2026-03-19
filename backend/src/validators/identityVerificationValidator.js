import { body } from 'express-validator';

const ACTION_TYPES = [
  'PASSWORD_CHANGE',
  'PASSWORD_RESET_CONFIRM',
  'EMAIL_UPDATE',
  'SESSIONS_REVOKE',
  'ACCOUNT_UNLOCK'
];

const challengeRequestValidator = [
  body('accountIdentifier').isString().trim().isLength({ min: 3, max: 320 }),
  body('actionType').isIn(ACTION_TYPES),
  body('channel').optional().isIn(['EMAIL'])
];

const challengeValidateValidator = [
  body('challengeId').isUUID(),
  body('code').isString().isLength({ min: 6, max: 6 }).matches(/^\d{6}$/)
];

export { ACTION_TYPES, challengeRequestValidator, challengeValidateValidator };