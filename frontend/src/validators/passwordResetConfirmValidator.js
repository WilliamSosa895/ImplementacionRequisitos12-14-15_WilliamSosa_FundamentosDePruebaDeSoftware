const validatePasswordPolicy = (password) => {
  if (!password || password.length < 12) return 'La contraseña debe tener mínimo 12 caracteres.';
  if (!/[A-Z]/.test(password)) return 'La contraseña debe incluir mayúscula.';
  if (!/[a-z]/.test(password)) return 'La contraseña debe incluir minúscula.';
  if (!/[0-9]/.test(password)) return 'La contraseña debe incluir número.';
  if (!/[^A-Za-z0-9]/.test(password)) return 'La contraseña debe incluir símbolo.';
  return null;
};

const validatePasswordConfirmation = (password, confirmation) => {
  if (password !== confirmation) return 'La confirmación no coincide.';
  return null;
};

export { validatePasswordPolicy, validatePasswordConfirmation };
