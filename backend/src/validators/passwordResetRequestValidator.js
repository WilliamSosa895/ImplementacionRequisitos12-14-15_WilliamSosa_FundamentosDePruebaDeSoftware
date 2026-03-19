import { body } from 'express-validator';

const passwordResetRequestValidator = [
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
    .normalizeEmail()
];

export { passwordResetRequestValidator };
