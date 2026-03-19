import {
  requestIdentityVerificationChallenge,
  validateIdentityVerificationChallenge
} from '../services/identityVerificationService.js';

const identityVerificationChallengeController = async (req, res, next) => {
  try {
    const result = await requestIdentityVerificationChallenge({
      accountIdentifier: req.body.accountIdentifier,
      actionType: req.body.actionType,
      channel: req.body.channel,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const identityVerificationValidateController = async (req, res, next) => {
  try {
    const result = await validateIdentityVerificationChallenge({
      challengeId: req.body.challengeId,
      code: req.body.code,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export { identityVerificationChallengeController, identityVerificationValidateController };