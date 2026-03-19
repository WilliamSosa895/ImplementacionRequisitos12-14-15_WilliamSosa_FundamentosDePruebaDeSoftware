import { registerUser as registerUserService } from '../services/authRegisterService.js';
import { handleRegisterError } from '../middleware/registerErrorHandler.js';

const registerUserController = async (req, res, next) => {
  try {
    const result = await registerUserService(req.body);
    res.status(201).json(result);
  } catch (error) {
    if (error?.code === 'EMAIL_ALREADY_EXISTS') {
      res.status(409).json({ error: error.message });
      return;
    }
    handleRegisterError(error, next);
  }
};

const registerUser = registerUserController;
const authRegisterController = registerUserController;

export { authRegisterController, registerUser };
