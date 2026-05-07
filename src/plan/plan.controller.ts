import { Request, Response, NextFunction } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/httpResponse';
import { planService } from './plan.service';

export const planController = {
  getAll: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const plans = await planService.getAll();
    return successResponse(res, 'Planes obtenidos correctamente', plans);
  }),

  getById: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const plan = await planService.getById(req.params.id);
    if (!plan) {
      return res.status(404).json({ ok: false, message: 'Plan no encontrado' });
    }
    return successResponse(res, 'Plan obtenido correctamente', plan);
  }),

  create: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const plan = await planService.create(req.body);
    return successResponse(res, 'Plan creado correctamente', plan, 201);
  }),

  update: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const plan = await planService.update(req.params.id, req.body);
    if (!plan) {
      return res.status(404).json({ ok: false, message: 'Plan no encontrado' });
    }
    return successResponse(res, 'Plan actualizado correctamente', plan);
  }),
};
