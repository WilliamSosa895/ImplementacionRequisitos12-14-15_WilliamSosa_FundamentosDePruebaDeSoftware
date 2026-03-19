import { hashPassword } from './passwordHashService.js';

const hashRegisterPassword = async (password) => hashPassword(password);

export { hashRegisterPassword };
