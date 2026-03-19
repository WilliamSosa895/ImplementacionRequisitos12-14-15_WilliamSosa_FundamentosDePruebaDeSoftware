import { body } from 'express-validator';

const passwordRegex = {
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  symbol: /[^A-Za-z0-9]/
};

const passwordResetConfirmValidator = [
  body('token')
    .exists({ values: 'falsy' })
    .withMessage('Token obligatorio.')
    .bail()
    .isLength({ min: 20, max: 512 })
    .withMessage('Token inválido.')
    .trim(),
  body('newPassword')
    .exists({ values: 'falsy' })
    .withMessage('Nueva contraseña obligatoria.')
    .bail()
    .isLength({ min: 12 })
    .withMessage('La contraseña debe tener mínimo 12 caracteres.')
    .bail()
    .custom((value) => passwordRegex.uppercase.test(value))
    .withMessage('La contraseña debe incluir mayúscula.')
    .bail()
    .custom((value) => passwordRegex.lowercase.test(value))
    .withMessage('La contraseña debe incluir minúscula.')
    .bail()
    .custom((value) => passwordRegex.number.test(value))
    .withMessage('La contraseña debe incluir número.')
    .bail()
    .custom((value) => passwordRegex.symbol.test(value))
    .withMessage('La contraseña debe incluir símbolo.'),
  body('confirmPassword')
    .exists({ values: 'falsy' })
    .withMessage('Confirmación obligatoria.')
    .bail()
    .custom((value, { req }) => value === req.body.newPassword)
    .withMessage('La confirmación no coincide.')
];

export { passwordResetConfirmValidator };
