import { Router } from 'express';
import { registerUser } from '../controllers/authRegisterController.js';
import { authRegisterValidator } from '../validators/authRegisterValidator.js';
import { validateRequest } from '../validators/commonValidators.js';

const router = Router();

router.post('/register', authRegisterValidator, validateRequest, registerUser);

const authRoutes = router;
const authRegisterRouter = router;

export { authRegisterRouter, authRoutes };
