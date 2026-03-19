const passwordRegex = {
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  symbol: /[^A-Za-z0-9]/
};

const validatePasswordPolicyRules = (password) => {
  if (typeof password !== 'string' || password.length < 12) {
    return 'La contraseña debe tener mínimo 12 caracteres.';
  }

  if (!passwordRegex.uppercase.test(password)) {
    return 'La contraseña debe incluir mayúscula.';
  }

  if (!passwordRegex.lowercase.test(password)) {
    return 'La contraseña debe incluir minúscula.';
  }

  if (!passwordRegex.number.test(password)) {
    return 'La contraseña debe incluir número.';
  }

  if (!passwordRegex.symbol.test(password)) {
    return 'La contraseña debe incluir símbolo.';
  }

  return null;
};

export { validatePasswordPolicyRules };
