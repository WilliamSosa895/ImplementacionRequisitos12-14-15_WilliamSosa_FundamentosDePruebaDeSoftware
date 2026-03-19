import React, { useState } from 'react';
import { registerUser } from '../services/authRegisterApi.js';
import { validateRegisterForm } from '../validators/authRegisterFormValidator.js';

function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    const validationError = validateRegisterForm({ email, password, confirmPassword });
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const response = await registerUser({
        email: email.trim(),
        password,
        confirmPassword
      });

      setMessage(response.message);
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    } catch (requestError) {
      setError(requestError?.message || 'No fue posible completar la solicitud.');
    }
  };

  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <h3>Registrar nueva cuenta</h3>
      <label htmlFor="register-email">Email</label>
      <input
        id="register-email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Correo"
      />
      <label htmlFor="register-password">Password</label>
      <input
        id="register-password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Contraseña"
      />
      <label htmlFor="register-confirm-password">Confirmar Password</label>
      <input
        id="register-confirm-password"
        type="password"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        placeholder="Confirmar contraseña"
      />
      <button type="submit">Registrarse</button>
      {error && <p className="error-message">{error}</p>}
      {message && <p className="info-message">{message}</p>}
    </form>
  );
}

export { RegisterForm };
