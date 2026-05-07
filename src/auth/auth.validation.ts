import Joi from 'joi';

export const registerSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required().messages({
    'string.empty': 'El nombre es requerido',
    'string.min': 'El nombre debe tener al menos 2 caracteres',
    'string.max': 'El nombre debe tener máximo 50 caracteres',
  }),
  lastName: Joi.string().min(2).max(50).required().messages({
    'string.empty': 'El apellido es requerido',
    'string.min': 'El apellido debe tener al menos 2 caracteres',
    'string.max': 'El apellido debe tener máximo 50 caracteres',
  }),
  email: Joi.string().email().required().messages({
    'string.empty': 'El email es requerido',
    'string.email': 'El email debe ser válido',
  }),
  password: Joi.string().min(6).required().messages({
    'string.empty': 'La contraseña es requerida',
    'string.min': 'La contraseña debe tener al menos 6 caracteres',
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.empty': 'El email es requerido',
    'string.email': 'El email debe ser válido',
  }),
  password: Joi.string().required().messages({
    'string.empty': 'La contraseña es requerida',
  }),
});
