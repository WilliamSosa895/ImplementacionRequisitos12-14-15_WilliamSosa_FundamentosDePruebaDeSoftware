import { requestPasswordReset } from '../services/passwordResetRequestService.js';

const passwordResetRequestController = async (req, res, next) => {
  try {
    const result = await requestPasswordReset({
      email: req.body.email,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export { passwordResetRequestController };
