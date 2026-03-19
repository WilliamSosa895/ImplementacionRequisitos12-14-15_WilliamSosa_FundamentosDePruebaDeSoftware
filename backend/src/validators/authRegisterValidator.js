import { body } from 'express-validator';
import { validatePasswordPolicyRules } from './passwordPolicyValidator.js';

const sanitizeRegisterPayload = (payload) => ({
  email: payload?.email?.trim().toLowerCase(),
  password: payload?.password,
  confirmPassword: payload?.confirmPassword
});

const authRegisterValidator = [
  body('email')
    .exists({ values: 'falsy' })
    .withMessage('El correo es obligatorio.')
    .bail()
    .isEmail()
    .withMessage('Correo inválido.')
    .bail()
    .isLength({ max: 255 })
    .withMessage('Correo inválido.')
    .trim()
    .normalizeEmail(),
  body('password')
    .exists({ values: 'falsy' })
    .withMessage('La contraseña es obligatoria.')
    .bail()
    .custom((value) => {
      const errorMessage = validatePasswordPolicyRules(value);
      if (errorMessage) {
        throw new Error(errorMessage);
      }
      return true;
    }),
  body('confirmPassword')
    .exists({ values: 'falsy' })
    .withMessage('La confirmación es obligatoria.')
    .bail()
    .custom((value, { req }) => value === req.body.password)
    .withMessage('La confirmación no coincide.')
];

export { authRegisterValidator, sanitizeRegisterPayload };
