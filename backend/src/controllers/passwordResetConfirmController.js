import { confirmPasswordReset } from '../services/passwordResetConfirmService.js';

const passwordResetConfirmController = async (req, res, next) => {
  try {
    const result = await confirmPasswordReset({
      token: req.body.token,
      newPassword: req.body.newPassword,
      verificationChallengeId: req.body.verificationChallengeId,
      verificationCode: req.body.verificationCode,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export { passwordResetConfirmController };
