import React, { useState } from 'react';
import { requestPasswordReset } from '../services/passwordResetApi.js';
import { validateEmail } from '../validators/passwordResetRequestValidator.js';
import { RegisterForm } from '../components/RegisterForm.jsx';

function PasswordResetRequestPage() {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginMessage, setLoginMessage] = useState('');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmittingReset, setIsSubmittingReset] = useState(false);

  const closeResetModal = () => {
    setShowResetModal(false);
    setError('');
    setMessage('');
    setEmail('');
    setIsSubmittingReset(false);
  };

  const closeRegisterModal = () => {
    setShowRegisterModal(false);
  };

  const onLoginSubmit = (event) => {
    event.preventDefault();
    setLoginMessage('Inicio de sesión disponible próximamente.');
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (isSubmittingReset) {
      return;
    }

    setIsSubmittingReset(true);
    setError('');
    setMessage('');

    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      setIsSubmittingReset(false);
      return;
    }

    try {
      const response = await requestPasswordReset(email.trim());
      setMessage(response.message);
    } catch (requestError) {
      if (requestError?.code === 'RATE_LIMITED') {
        setError('Se alcanzo el limite de intentos. Espera unos minutos antes de volver a intentar.');
      } else {
        setMessage('Si el correo corresponde a una cuenta activa, recibiras instrucciones.');
      }
    } finally {
      setIsSubmittingReset(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Iniciar sesión</h1>
        <p className="auth-subtitle">Ingresa con tu correo y contraseña.</p>

        <form className="auth-form" onSubmit={onLoginSubmit}>
          <label htmlFor="login-email">Correo</label>
          <input
            id="login-email"
            type="email"
            value={loginEmail}
            onChange={(event) => setLoginEmail(event.target.value)}
            placeholder="tu_correo@ejemplo.com"
          />

          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            type="password"
            value={loginPassword}
            onChange={(event) => setLoginPassword(event.target.value)}
            placeholder="********"
          />

          <button type="submit">Iniciar sesión</button>
          {loginMessage && <p className="info-message">{loginMessage}</p>}
        </form>

        <div className="auth-actions">
          <button type="button" className="link-button" onClick={() => setShowRegisterModal(true)}>
            ¿No tienes cuenta? Registrate
          </button>
          <button type="button" className="link-button" onClick={() => setShowResetModal(true)}>
            ¿Olvidaste tu contraseña?
          </button>
        </div>
      </section>

      {showRegisterModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h2>Registro de usuario</h2>
              <button type="button" className="close-button" onClick={closeRegisterModal}>
                ×
              </button>
            </div>
            <RegisterForm />
          </div>
        </div>
      )}

      {showResetModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h2>Recuperar contraseña</h2>
              <button type="button" className="close-button" onClick={closeResetModal}>
                ×
              </button>
            </div>

            <form className="auth-form" onSubmit={onSubmit}>
              <label htmlFor="reset-email">Correo de recuperación</label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="tu_correo@ejemplo.com"
              />
              <button type="submit" disabled={isSubmittingReset}>
                {isSubmittingReset ? 'Enviando...' : 'Solicitar restablecimiento'}
              </button>
              {error && <p className="error-message">{error}</p>}
              {message && <p className="info-message">{message}</p>}
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export { PasswordResetRequestPage };
