import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/httpResponse';

export const getTestUser = asyncHandler(async (req: Request, res: Response) => {
  return successResponse(res, 'Módulo de usuarios funcionando correctamente');
});
