import { Request, Response, NextFunction } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/httpResponse';
import { authService } from './auth.service';
import { registerSchema, loginSchema } from './auth.validation';
import { AuthRequest } from './auth.middleware';

export const authController = {
  register: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        ok: false,
        message: 'Error de validación',
        errors: error.details.map((d) => d.message),
      });
    }

    const result = await authService.register(value);
    return successResponse(res, 'Usuario registrado correctamente', result, 201);
  }),

  login: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        ok: false,
        message: 'Error de validación',
        errors: error.details.map((d) => d.message),
      });
    }

    const result = await authService.login(value);
    return successResponse(res, 'Login realizado correctamente', result);
  }),

  getMe: asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = await authService.getMe(req.user._id);
    return successResponse(res, 'Usuario autenticado', { user });
  }),
};
