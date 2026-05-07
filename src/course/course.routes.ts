import express from 'express';
import { courseController } from './course.controller';

const router = express.Router();

router.get('/', courseController.getAll);
router.get('/:slug', courseController.getBySlug);
router.post('/', courseController.create);
router.patch('/:id', courseController.update);

export default router;
