const validateEmail = (email) => {
  if (!email || !String(email).trim()) {
    return 'El correo es obligatorio.';
  }

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(String(email).trim())) {
    return 'Correo invalido.';
  }

  return null;
};

const validatePasswordPolicy = (password) => {
  const value = String(password || '');

  if (value.length < 12) {
    return 'La contrasena debe tener minimo 12 caracteres.';
  }

  if (!/[A-Z]/.test(value)) {
    return 'La contrasena debe incluir mayuscula.';
  }

  if (!/[a-z]/.test(value)) {
    return 'La contrasena debe incluir minuscula.';
  }

  if (!/[0-9]/.test(value)) {
    return 'La contrasena debe incluir numero.';
  }

  if (!/[^A-Za-z0-9]/.test(value)) {
    return 'La contrasena debe incluir simbolo.';
  }

  return null;
};

const validatePasswordConfirmation = (password, confirmPassword) => {
  if (String(password) !== String(confirmPassword)) {
    return 'La confirmacion no coincide.';
  }

  return null;
};

export { validateEmail, validatePasswordPolicy, validatePasswordConfirmation };
