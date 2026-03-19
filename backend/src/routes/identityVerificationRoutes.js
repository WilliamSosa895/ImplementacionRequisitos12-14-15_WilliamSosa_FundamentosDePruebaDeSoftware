import { Router } from 'express';
import {
  identityVerificationChallengeController,
  identityVerificationValidateController
} from '../controllers/identityVerificationController.js';
import {
  challengeRequestValidator,
  challengeValidateValidator
} from '../validators/identityVerificationValidator.js';
import { validateRequest } from '../validators/commonValidators.js';

const identityVerificationRoutes = Router();

identityVerificationRoutes.post(
  '/challenges',
  challengeRequestValidator,
  validateRequest,
  identityVerificationChallengeController
);

identityVerificationRoutes.post(
  '/validate',
  challengeValidateValidator,
  validateRequest,
  identityVerificationValidateController
);

export { identityVerificationRoutes };