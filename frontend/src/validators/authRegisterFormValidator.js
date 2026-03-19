const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return 'El correo es obligatorio.';
  }

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email.trim())) {
    return 'Correo inválido.';
  }

  if (email.trim().length > 255) {
    return 'Correo inválido.';
  }

  return null;
};

const validatePasswordPolicy = (password) => {
  if (!password || password.length < 12) {
    return 'La contraseña debe tener mínimo 12 caracteres.';
  }

  if (!/[A-Z]/.test(password)) {
    return 'La contraseña debe incluir mayúscula.';
  }

  if (!/[a-z]/.test(password)) {
    return 'La contraseña debe incluir minúscula.';
  }

  if (!/[0-9]/.test(password)) {
    return 'La contraseña debe incluir número.';
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return 'La contraseña debe incluir símbolo.';
  }

  return null;
};

const validatePasswordConfirmation = (password, confirmPassword) => {
  if (!confirmPassword) {
    return 'La confirmación es obligatoria.';
  }

  if (password !== confirmPassword) {
    return 'La confirmación no coincide.';
  }

  return null;
};

const validateRegisterForm = ({ email, password, confirmPassword }) => {
  return (
    validateEmail(email) ||
    validatePasswordPolicy(password) ||
    validatePasswordConfirmation(password, confirmPassword)
  );
};

export {
  validateEmail,
  validatePasswordPolicy,
  validatePasswordConfirmation,
  validateRegisterForm
};
