import { Request, Response, NextFunction } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/httpResponse';
import { videoService } from './video.service';

export const videoController = {
  getAll: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const videos = await videoService.getAll();
    return successResponse(res, 'Videos obtenidos correctamente', videos);
  }),

  getByCourse: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const videos = await videoService.getByCourse(req.params.courseId);
    return successResponse(res, 'Videos del curso obtenidos correctamente', videos);
  }),

  getById: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const video = await videoService.getById(req.params.id);
    if (!video) {
      return res.status(404).json({ ok: false, message: 'Video no encontrado' });
    }
    return successResponse(res, 'Video obtenido correctamente', video);
  }),

  create: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const video = await videoService.create(req.body);
    return successResponse(res, 'Video creado correctamente', video, 201);
  }),

  update: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const video = await videoService.update(req.params.id, req.body);
    if (!video) {
      return res.status(404).json({ ok: false, message: 'Video no encontrado' });
    }
    return successResponse(res, 'Video actualizado correctamente', video);
  }),
};
