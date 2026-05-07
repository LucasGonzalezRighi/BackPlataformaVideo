import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/httpResponse';

export const getTestNotification = asyncHandler(async (req: Request, res: Response) => {
  return successResponse(res, 'Módulo de notificaciones funcionando correctamente');
});
