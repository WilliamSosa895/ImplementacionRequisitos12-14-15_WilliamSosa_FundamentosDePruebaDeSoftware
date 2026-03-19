const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return 'El correo es obligatorio.';
  }

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email.trim())) {
    return 'Correo inválido.';
  }

  return null;
};

export { validateEmail };
