import { apiPost } from './apiClient.js';

const registerUser = ({ email, password, confirmPassword }) =>
  apiPost('/api/auth/register', {
    email,
    password,
    confirmPassword
  });

export { registerUser };
