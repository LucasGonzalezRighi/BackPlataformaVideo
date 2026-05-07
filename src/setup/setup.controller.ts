import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/httpResponse';
import { getSetupStatus, seedDatabase } from './setup.service';

export const getTestSetup = asyncHandler(async (req: Request, res: Response) => {
  return successResponse(res, 'Módulo de configuración inicial funcionando correctamente');
});

export const seed = asyncHandler(async (req: Request, res: Response) => {
  const result = await seedDatabase();
  return successResponse(res, result.message, result);
});
