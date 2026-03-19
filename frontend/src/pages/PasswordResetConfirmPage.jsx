import React, { useState } from 'react';
import { confirmPasswordReset } from '../services/passwordResetApi.js';
import { validatePasswordPolicy, validatePasswordConfirmation } from '../validators/passwordResetConfirmValidator.js';

function PasswordResetConfirmPage({ token }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [verificationChallengeId, setVerificationChallengeId] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [needsIdentityVerification, setNeedsIdentityVerification] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    const policyError = validatePasswordPolicy(newPassword);
    if (policyError) {
      setError(policyError);
      return;
    }

    const confirmationError = validatePasswordConfirmation(newPassword, confirmPassword);
    if (confirmationError) {
      setError(confirmationError);
      return;
    }

    if (needsIdentityVerification && String(verificationCode).trim().length !== 6) {
      setError('Ingresa el codigo temporal de 6 digitos.');
      return;
    }

    try {
      const response = await confirmPasswordReset(
        token,
        newPassword,
        confirmPassword,
        verificationChallengeId,
        needsIdentityVerification ? verificationCode.trim() : undefined
      );

      setMessage(response.message);
      setNeedsIdentityVerification(false);
      setVerificationCode('');
    } catch (requestError) {
      if (requestError?.code === 'IDENTITY_VERIFICATION_REQUIRED') {
        setNeedsIdentityVerification(true);
        setVerificationChallengeId(requestError.challengeId || '');
        setError('Verificacion requerida: revisa tu correo e ingresa el codigo temporal.');
        return;
      }

      if (requestError?.nextAction) {
        setError(`${requestError.message} ${requestError.nextAction}`.trim());
        return;
      }

      setError(requestError?.message || 'No fue posible completar la solicitud.');
    }
  };

  return (
    <main className="auth-page">
      <section className="reset-card">
        <form className="auth-form" onSubmit={onSubmit}>
          <h1>Nueva contraseña</h1>
          <p className="auth-subtitle">Ingresa tu nueva contraseña para completar el proceso.</p>
          <label htmlFor="new-password">Nueva contraseña</label>
          <input
            id="new-password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Nueva contraseña"
          />
          <label htmlFor="confirm-password">Confirmación</label>
          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirmación"
          />
          {needsIdentityVerification && (
            <>
              <label htmlFor="verification-code">Codigo de verificacion</label>
              <input
                id="verification-code"
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="123456"
                inputMode="numeric"
                maxLength={6}
              />
              <p className="auth-subtitle">
                Se envio un codigo temporal al correo registrado. Debes validarlo para continuar.
              </p>
            </>
          )}
          <button type="submit">Actualizar contraseña</button>
          {error && <p className="error-message">{error}</p>}
          {message && <p className="info-message">{message}</p>}
        </form>
      </section>
    </main>
  );
}

export { PasswordResetConfirmPage };
