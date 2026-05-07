import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/httpResponse';

export const getTestMail = asyncHandler(async (req: Request, res: Response) => {
  return successResponse(res, 'Módulo de mail funcionando correctamente');
});
