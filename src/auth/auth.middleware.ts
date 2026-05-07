import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../utils/env';
import { AppError } from '../utils/errors';
import { User } from '../user/user.model';

export interface AuthRequest extends Request {
  user?: any;
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('No se proporcionó token de autenticación', 401);
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, env.JWT_SECRET) as any;

    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      throw new AppError('Usuario no encontrado', 401);
    }

    req.user = user;
    next();
  } catch (error: any) {
    next(new AppError('Token inválido o expirado', 401));
  }
};
