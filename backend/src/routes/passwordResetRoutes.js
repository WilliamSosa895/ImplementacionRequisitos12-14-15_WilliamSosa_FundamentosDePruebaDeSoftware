import { Router } from 'express';
import { passwordResetRequestController } from '../controllers/passwordResetRequestController.js';
import { passwordResetConfirmController } from '../controllers/passwordResetConfirmController.js';
import { resetRequestLimiter } from '../middleware/rateLimitMiddleware.js';
import { passwordResetRequestValidator } from '../validators/passwordResetRequestValidator.js';
import { passwordResetConfirmValidator } from '../validators/passwordResetConfirmValidator.js';
import { validateRequest } from '../validators/commonValidators.js';

const passwordResetRouter = Router();

passwordResetRouter.post('/request', resetRequestLimiter, passwordResetRequestValidator, validateRequest, passwordResetRequestController);
passwordResetRouter.post('/confirm', passwordResetConfirmValidator, validateRequest, passwordResetConfirmController);

export { passwordResetRouter };
