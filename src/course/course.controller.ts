import { Request, Response, NextFunction } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { successResponse } from '../utils/httpResponse';
import { courseService } from './course.service';

export const courseController = {
  getAll: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const courses = await courseService.getAll();
    return successResponse(res, 'Cursos obtenidos correctamente', courses);
  }),

  getBySlug: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const course = await courseService.getBySlug(req.params.slug);
    if (!course) {
      return res.status(404).json({ ok: false, message: 'Curso no encontrado' });
    }
    return successResponse(res, 'Curso obtenido correctamente', course);
  }),

  create: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const course = await courseService.create(req.body);
    return successResponse(res, 'Curso creado correctamente', course, 201);
  }),

  update: asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const course = await courseService.update(req.params.id, req.body);
    if (!course) {
      return res.status(404).json({ ok: false, message: 'Curso no encontrado' });
    }
    return successResponse(res, 'Curso actualizado correctamente', course);
  }),
};
