import Joi from 'joi';

export const planSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().min(10).required(),
  price: Joi.number().min(0).required(),
  accessLevel: Joi.number().min(1).max(10).required(),
  isActive: Joi.boolean(),
});
